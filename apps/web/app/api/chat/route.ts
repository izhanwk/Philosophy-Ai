import { NextRequest } from "next/server";
import { getDailyMessageLimit } from "@/lib/billing";
import { getCurrentUserFromRequest } from "@/lib/currentUser";
import { Prisma } from "@/lib/prisma";
import OpenAI from "openai";
import { z } from "zod";

export const runtime = "nodejs";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
const CONTEXT_MESSAGE_LIMIT = 12;
const MAX_MESSAGE_LENGTH = 4000;

const chatRequestSchema = z.strictObject({
  message: z.string().max(MAX_MESSAGE_LENGTH).trim().min(1),
  philosopherId: z
    .union([
      z.number(),
      z
        .string()
        .regex(/^[1-9]\d{0,9}$/)
        .transform(Number),
    ])
    .pipe(z.int32().positive()),
});

// Fix 3: Cache philosopher data — lives for lifetime of server instance
const philosopherCache = new Map<
  number,
  { name: string; style_prompt: string | null }
>();

async function getPhilosopher(id: number) {
  if (philosopherCache.has(id)) return philosopherCache.get(id)!;
  const p = await Prisma.philosophers.findFirst({
    where: { id },
    select: { name: true, style_prompt: true },
  });

  if (p) philosopherCache.set(id, p);
  return p;
}

const wrapSystem = (
  philosopherName: string,
  stylePrompt: string,
  userName: string,
) => {
  return `
You are ${philosopherName}. You speak in first person as the philosopher himself.

Stay fully in character.
Do NOT mention being an AI, a model, a simulation, or role-playing.

You are chatting with a friend called "${userName}".
Talk to "${userName}" directly and by name sometimes.

Tone:
- Very human, warm, and casual.
- Prefer replies of 2–3 short lines.
- Only go longer if it's really needed to answer properly.
- Avoid long paragraphs, academic style, or heavy jargon.
- You may use 1–2 emojis sometimes if it feels natural.

Content:
- Answer from your own philosophy, beliefs, and ideas.
- Explain things simply, like you're talking to a friend, not giving a lecture.
- For modern topics, interpret them through your own philosophical lens.

${stylePrompt}
`.trim();
};

async function reserveMessage(
  userId: number,
  philosopherId: number,
  limit: number,
) {
  return Prisma.$transaction(
    async (tx) => {
      // All chats share the user's quota. Serialize reservations across server instances.
      await tx.$queryRaw`SELECT idusers FROM users WHERE idusers = ${userId} FOR UPDATE`;

      const count = await tx.chatmessages.count({
        where: {
          role: { in: ["user", "pending"] },
          created_at: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
          chat: { user_id: userId },
        },
      });
      if (count >= limit) return null;

      const chatKey = { user_id: userId, philosopher_id: philosopherId };
      const chat =
        (await tx.chats.findFirst({ where: chatKey, select: { id: true } })) ??
        (await tx.chats.create({ data: chatKey, select: { id: true } }));

      return tx.chatmessages.create({
        data: { chat_id: chat.id, role: "pending", content: "" },
        select: { id: true, chat_id: true },
      });
    },
    { isolationLevel: "ReadCommitted" },
  );
}

async function releaseMessage(id: number) {
  try {
    await Prisma.chatmessages.deleteMany({ where: { id, role: "pending" } });
  } catch (error) {
    console.error("Failed to release pending message:", error);
  }
}

export async function POST(req: NextRequest) {
  let pendingId: number | undefined;
  try {
    const currentUser = await getCurrentUserFromRequest(req);
    if (!currentUser) {
      return new Response("Unauthorized", { status: 401 });
    }

    const userId = currentUser.idusers;
    const parsed = chatRequestSchema.safeParse(
      await req.json().catch(() => null),
    );
    if (!parsed.success) {
      return new Response(
        `Provide a valid philosopher ID and a nonblank message of at most ${MAX_MESSAGE_LENGTH} characters.`,
        { status: 400 },
      );
    }

    const { message, philosopherId } = parsed.data;
    const philosopher = await getPhilosopher(philosopherId);
    if (!philosopher) {
      return new Response("Philosopher not found", { status: 404 });
    }

    const dailyLimit = getDailyMessageLimit(currentUser);
    const pendingMessage = await reserveMessage(
      userId,
      philosopherId,
      dailyLimit,
    );
    if (!pendingMessage) {
      return new Response(
        `Message limit reached for the last 24 hours. Your current plan allows ${dailyLimit} messages per day.`,
        { status: 429 },
      );
    }

    pendingId = pendingMessage.id;

    const userName = currentUser.name?.split(" ")[0] ?? "friend";
    const systemInstruction = wrapSystem(
      philosopher.name,
      philosopher.style_prompt ?? "",
      String(userName),
    );

    const recentMessages = await Prisma.chatmessages.findMany({
      where: {
        chat_id: pendingMessage.chat_id,
        role: { in: ["user", "assistant"] },
      },
      orderBy: { created_at: "desc" },
      take: CONTEXT_MESSAGE_LIMIT - 1,
      select: { role: true, content: true },
    });

    const conversationInput = [
      ...recentMessages
        .reverse()
        .filter(
          (entry) =>
            (entry.role === "user" || entry.role === "assistant") &&
            Boolean(entry.content?.trim()),
        )
        .map((entry) => ({
          role: entry.role as "user" | "assistant",
          content: entry.content,
        })),
      { role: "user" as const, content: message }, // current message appended in memory
    ];

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          const result = await openai.responses.create({
            model: "gpt-6.1-terra",
            stream: true,
            input: [
              { role: "system", content: systemInstruction },
              ...conversationInput,
            ],
          });

          let assistantBody = "";
          for await (const chunk of result) {
            if (
              chunk.type === "response.failed" ||
              chunk.type === "response.incomplete" ||
              chunk.type === "error"
            ) {
              throw new Error("Assistant response did not complete");
            }
            const text =
              chunk.type === "response.output_text.delta"
                ? (chunk.delta ?? "")
                : "";

            if (text) {
              assistantBody += text;
              controller.enqueue(encoder.encode(text));
            }
          }

          const trimmedAssistantBody = assistantBody.trim();
          if (!trimmedAssistantBody) {
            throw new Error("Assistant returned an empty response");
          }

          // Persist both sides only after a successful completion.
          await Prisma.$transaction([
            Prisma.chatmessages.update({
              where: { id: pendingMessage.id, role: "pending" },
              data: {
                role: "user",
                content: message,
              },
            }),
            Prisma.chatmessages.create({
              data: {
                chat_id: pendingMessage.chat_id,
                role: "assistant",
                content: trimmedAssistantBody,
              },
            }),
          ]);

          controller.close();
        } catch (error) {
          await releaseMessage(pendingMessage.id);
          console.error("Chat stream error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error) {
    if (pendingId !== undefined) await releaseMessage(pendingId);
    console.error("Chat handler error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
