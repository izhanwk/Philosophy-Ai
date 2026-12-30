import type { AxiosInstance } from "axios";

export type LoginData = { email: string; password: string };
export type RegistrationData = LoginData & { name: string };

export function createAuthApi(client: AxiosInstance) {
  return {
    login(data: LoginData) {
      return client.post("/api/login", data);
    },
    logout() {
      return client.post("/api/logout");
    },
    requestRegistrationCode(email: string) {
      return client.post("/api/register", { email });
    },
    verifyOtp(otp: string, data: RegistrationData) {
      return client.post("/api/verifyOTP", { otp, data });
    },
    requestPasswordReset(email: string) {
      return client.post("/api/password/request", { email });
    },
    resetPassword(data: LoginData & { otp: string }) {
      return client.post("/api/password/reset", data);
    },
  };
}
