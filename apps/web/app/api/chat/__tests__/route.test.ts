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

  function request() {
    return new NextRequest("http://localhost/api/chat", {
      method: "POST",
      body: JSON.stringify({
        philosopherId: "1",
        message: "Now add 20 into it",
      }),
    });
  }

  it("reserves a slot before streaming and commits the same message with the reply", async () => {
    const { POST } = await import("../route");
    const req = request();
    const res = await POST(req);
    await res.text();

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
    expect(prismaMock.$transaction).toHaveBeenCalledWith([
      expect.any(Promise),
      expect.any(Promise),
    ]);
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
