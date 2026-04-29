import type { AstroCookies } from "astro";

const AUTH_COOKIE = "token";

export function getAuthCookie(cookies: AstroCookies): string | undefined {
  return cookies.get(AUTH_COOKIE)?.value;
}

export function setAuthCookie(cookies: AstroCookies, token: string): void {
  cookies.set(AUTH_COOKIE, token, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: import.meta.env.PROD,
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearAuthCookie(cookies: AstroCookies): void {
  cookies.delete(AUTH_COOKIE, { path: "/" });
}
