import { config } from "../config";
import { getAccessToken } from "../auth/token";
import { ApiError } from "./types";

export async function apiClient<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAccessToken();
  const baseHeaders: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) baseHeaders.Authorization = `Bearer ${token}`;

  const res = await fetch(`${config.apiBaseUrl}${path}`, {
    headers: { ...baseHeaders, ...(init?.headers || {}) },
    ...init,
  });

  if (!res.ok) {
    let details: unknown = null;
    try {
      details = await res.json();
    } catch {
      details = null;
    }
    throw new ApiError({
      message: `API request failed: ${res.status}`,
      status: res.status,
      details,
    });
  }

  if (res.status === 204) return {} as T;
  return res.json() as Promise<T>;
}
