import { clearAccessToken, setAccessToken } from "../auth/token";
import { apiClient } from "./client";
import type { ApiSuccess } from "./types";

export const authApi = {
  login: async (payload: { email: string; password: string }) => {
    const response = await apiClient<ApiSuccess<{ token: string }>>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (response.data?.token) setAccessToken(response.data.token);
    return response;
  },
  logout: async () => {
    try {
      await apiClient("/auth/logout", { method: "POST" });
    } finally {
      clearAccessToken();
    }
  },
};
