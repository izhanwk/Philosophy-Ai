import type { AxiosInstance } from "axios";
import type { RefreshRequest } from "./client";

export type ChatHistory = {
  hasMore: boolean;
  messages: Array<{
    content: string | null;
    created_at: string | null;
    id: number;
    role: string;
  }>;
};

export function createChatApi(client: AxiosInstance, request: RefreshRequest) {
  return {
    async getChatHistory(philosopherId: string | number, cursor?: string | null) {
      const { data } = await request<ChatHistory>({
        url: "/api/chat/history",
        method: "POST",
        data: { philosopherId, cursor },
      });
      return data;
    },

    async sendMessage(message: string, philosopherId: string | number) {
      // Return the raw response so the UI can read each chunk as it arrives.
      const credentials = client.defaults.withCredentials ? "include" : "same-origin";
      const send = () =>
        fetch(client.getUri({ url: "/api/chat" }), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, philosopherId }),
          credentials,
        });

      const response = await send();
      if (response.status !== 401 && response.status !== 403) {
        return response;
      }

      const refresh = await fetch(client.getUri({ url: "/api/refresh" }), {
        method: "POST",
        credentials,
      });
      return refresh.ok ? send() : response;
    },
  };
}
