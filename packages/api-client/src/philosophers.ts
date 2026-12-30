import type { AxiosInstance } from "axios";

export type Philosopher = {
  id: string | number;
  name: string;
  image_url: string;
  description: string;
};

export function createPhilosophersApi(client: AxiosInstance) {
  return {
    async getPhilosophers() {
      const { data } = await client.get<{ philosophers: Philosopher[] }>(
        "/api/philosophers",
        { headers: { "Cache-Control": "no-store" } },
      );
      return data.philosophers ?? [];
    },
  };
}
