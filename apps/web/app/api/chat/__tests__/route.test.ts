/** @jest-environment node */

export {};

import { NextRequest } from "next/server";

const getCurrentUserFromRequestMock = jest.fn();
const openAiCreateMock = jest.fn();

const prismaMock = {
  $transaction: jest.fn(),
  $queryRaw: jest.fn(),
  chatmessages: {
    count: jest.fn(),
    update: jest.fn(),
    deleteMany: jest.fn(),
    create: jest.fn(),
    findMany: jest.fn(),
  },
  philosophers: {
    findFirst: jest.fn(),
  },
  chats: {
    findFirst: jest.fn(),
    create: jest.fn(),
  },
};

jest.mock("@/lib/currentUser", () => ({
  getCurrentUserFromRequest: (...args: unknown[]) =>
    getCurrentUserFromRequestMock(...args),
}));

jest.mock("@/lib/prisma", () => ({
  Prisma: prismaMock,
}));

jest.mock("openai", () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({
    responses: {
      create: (...args: unknown[]) => openAiCreateMock(...args),
    },
  })),
}));

describe("POST /api/chat", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    prismaMock.$transaction.mockImplementation((operation) =>
      typeof operation === "function"
        ? operation(prismaMock)
        : Promise.all(operation),
    );
    prismaMock.chatmessages.update.mockResolvedValue({ id: 100 });
    getCurrentUserFromRequestMock.mockResolvedValue({
      idusers: 4,
      name: "Ishan Khan",
      subscription_status: null,
      subscription_current_period_end: null,
    });
    prismaMock.chatmessages.count.mockResolvedValue(0);
    prismaMock.philosophers.findFirst.mockResolvedValue({
      name: "Aristotle",
      style_prompt: "Speak with practical clarity.",
    });
    prismaMock.chats.findFirst.mockResolvedValue({ id: 15 });
    prismaMock.chatmessages.create
      .mockResolvedValueOnce({ id: 100, chat_id: 15 })
      .mockResolvedValueOnce({ id: 101 });
    prismaMock.chatmessages.findMany.mockResolvedValue([
      { role: "assistant", content: "It equals 4." },
      { role: "user", content: "What does 2 + 2 equal?" },
    ]);
    openAiCreateMock.mockResolvedValue(
      (async function* () {
        yield { type: "response.output_text.delta", delta: "It is 24." };
      })(),
    );
  });

  const validBody = { philosopherId: "1", message: "Now add 20 into it" };

  function request(body = JSON.stringify(validBody)) {
    return new NextRequest("http://localhost/api/chat", {
      method: "POST",
      body,
    });
  }

  it.each([
    ["malformed JSON", "{"],
    ["null body", "null"],
    ["missing message", JSON.stringify({ philosopherId: 1 })],
    ["missing ID", JSON.stringify({ message: "Hello" })],
    ["unexpected field", JSON.stringify({ ...validBody, role: "system" })],
    ...Object.entries({
      empty: "",
      whitespace: "   ",
      null: null,
      numeric: 42,
      object: {},
      array: ["hello"],
      oversized: "a".repeat(4001),
    }).map(([kind, message]) => [
      `${kind} message`,
      JSON.stringify({ ...validBody, message }),
    ]),
    ...[0, -1, 1.5, true, null, [1], "", "1e2", "2147483648"].map(
      (philosopherId) => [
        `invalid ID ${JSON.stringify(philosopherId)}`,
        JSON.stringify({ ...validBody, philosopherId }),
      ],
    ),
  ])("returns 400 for %s before lookup or reservation", async (_, body) => {
    const { POST } = await import("../route");
    const response = await POST(request(body));
    expect(response.status).toBe(400);
    expect(prismaMock.philosophers.findFirst).not.toHaveBeenCalled();
    expect(prismaMock.$transaction).not.toHaveBeenCalled();
    expect(openAiCreateMock).not.toHaveBeenCalled();
  });

  it("rejects unknown philosophers without reserving a slot", async () => {
    const { POST } = await import("../route");
    prismaMock.philosophers.findFirst.mockResolvedValueOnce(null);
    const body = JSON.stringify({ ...validBody, philosopherId: 99 });
    const response = await POST(request(body));
    expect(response.status).toBe(404);
    expect(prismaMock.$transaction).not.toHaveBeenCalled();
    expect(openAiCreateMock).not.toHaveBeenCalled();
  });

  it("accepts a numeric ID and a message at the length limit", async () => {
    const { POST } = await import("../route");
    const body = JSON.stringify({ philosopherId: 2, message: "a".repeat(4000) });
    const response = await POST(request(body));
    expect(await response.text()).toBe("It is 24.");
  });

  it("reserves a slot before streaming and commits the same message with the reply", async () => {
    const { POST } = await import("../route");
    const req = request(
      JSON.stringify({ ...validBody, message: "  Now add 20 into it  " }),
    );
    const res = await POST(req);
    expect(await res.text()).toBe("It is 24.");
    expect(prismaMock.$transaction).toHaveBeenNthCalledWith(
      1,
      expect.any(Function),
      { isolationLevel: "ReadCommitted" },
    );
    expect(prismaMock.chats.findFirst).toHaveBeenCalledWith({
      where: { user_id: 4, philosopher_id: 1 },
      select: { id: true },
    });

    expect(prismaMock.$queryRaw.mock.calls[0][0].join("?")).toMatch(
      /FROM users WHERE idusers = .*FOR UPDATE/,
    );
    expect(prismaMock.$queryRaw.mock.calls[0][1]).toBe(4);
    expect(prismaMock.$queryRaw.mock.invocationCallOrder[0]).toBeLessThan(
      prismaMock.chatmessages.count.mock.invocationCallOrder[0],
    );
    expect(prismaMock.chatmessages.count).toHaveBeenCalledWith({
      where: {
        role: { in: ["user", "pending"] },
        created_at: { gte: expect.any(Date) },
        chat: { user_id: 4 },
      },
    });
    expect(prismaMock.chatmessages.create).toHaveBeenNthCalledWith(1, {
      data: { chat_id: 15, role: "pending", content: "" },
      select: { id: true, chat_id: true },
    });
    expect(
      prismaMock.chatmessages.create.mock.invocationCallOrder[0],
    ).toBeLessThan(openAiCreateMock.mock.invocationCallOrder[0]);
    expect(prismaMock.chatmessages.update).toHaveBeenCalledWith({
      where: { id: 100, role: "pending" },
      data: { role: "user", content: "Now add 20 into it" },
    });
    expect(openAiCreateMock).toHaveBeenCalledWith(
      expect.objectContaining({
        model: "gpt-6.1-terra",
        stream: true,
        input: [
          expect.objectContaining({ role: "system" }),
          { role: "user", content: "What does 2 + 2 equal?" },
          { role: "assistant", content: "It equals 4." },
          { role: "user", content: "Now add 20 into it" },
        ],
      }),
    );
    const writes = prismaMock.$transaction.mock.calls[1][0];
    expect(writes).toHaveLength(2);
    expect(writes[0]).toBe(prismaMock.chatmessages.update.mock.results[0].value);
    expect(writes[1]).toBe(prismaMock.chatmessages.create.mock.results[1].value);
    expect(prismaMock.chatmessages.create).toHaveBeenLastCalledWith({
      data: {
        chat_id: 15,
        role: "assistant",
        content: "It is 24.",
      },
    });
  });

  it("rejects a second request while the final slot is pending", async () => {
    const { POST } = await import("../route");
    prismaMock.chatmessages.count.mockImplementation(
      async () => 49 + prismaMock.chatmessages.create.mock.calls.length,
    );
    let finish!: () => void;
    const waiting = new Promise<void>((resolve) => {
      finish = resolve;
    });
    openAiCreateMock.mockResolvedValueOnce(
      (async function* () {
        await waiting;
        yield { type: "response.output_text.delta", delta: "Done" };
      })(),
    );
    const first = await POST(request());
    try {
      const second = await POST(request());
      expect(second.status).toBe(429);
      expect(openAiCreateMock).toHaveBeenCalledTimes(1);
      expect(prismaMock.chatmessages.create).toHaveBeenCalledTimes(1);
    } finally {
      finish();
    }
    expect(await first.text()).toBe("Done");
  });

  it("releases the pending slot if generation fails", async () => {
    const { POST } = await import("../route");
    openAiCreateMock.mockRejectedValueOnce(new Error("Generation failed"));
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    try {
      const response = await POST(request());
      await expect(response.text()).rejects.toThrow("Generation failed");
      expect(prismaMock.chatmessages.deleteMany).toHaveBeenCalledWith({
        where: { id: 100, role: "pending" },
      });
      expect(prismaMock.chatmessages.update).not.toHaveBeenCalled();
    } finally {
      log.mockRestore();
    }
  });
});
