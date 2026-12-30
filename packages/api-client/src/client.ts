import axios, {
  type AxiosRequestConfig,
  type AxiosResponse,
  type CreateAxiosDefaults,
} from "axios";
import { createAuthApi } from "./auth";
import { createBillingApi } from "./billing";
import { createChatApi } from "./chat";
import { createPhilosophersApi } from "./philosophers";

export type RefreshRequest = <T>(config: AxiosRequestConfig) => Promise<AxiosResponse<T>>;

export function getApiErrorResponse(error: unknown) {
  if (axios.isAxiosError<{ error?: string; message?: string }>(error)) {
    return error.response;
  }
}

export function createApiClient(config: CreateAxiosDefaults = {}) {
  const clientApi = axios.create({
    withCredentials: true,
    ...config,
  });

  async function requestWithRefresh<T>(
    requestConfig: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    try {
      return await clientApi.request<T>(requestConfig);
    } catch (error) {
      if (
        !axios.isAxiosError(error) ||
        (error.response?.status !== 401 && error.response?.status !== 403)
      ) {
        throw error;
      }

      const refreshResponse = await clientApi.post("/api/refresh");

      if (refreshResponse.status !== 200) {
        throw error;
      }

      return clientApi.request<T>(requestConfig);
    }
  }

  return {
    clientApi,
    requestWithRefresh,
    ...createAuthApi(clientApi),
    ...createBillingApi(requestWithRefresh),
    ...createChatApi(clientApi, requestWithRefresh),
    ...createPhilosophersApi(clientApi),
  };
}

export const {
  clientApi,
  requestWithRefresh,
  login,
  logout,
  requestRegistrationCode,
  verifyOtp,
  requestPasswordReset,
  resetPassword,
  getBillingStatus,
  getBillingUrl,
  getChatHistory,
  sendMessage,
  getPhilosophers,
} = createApiClient();
