export const config = {
  apiBaseUrl: import.meta.env.PUBLIC_API_BASE_URL || "http://localhost:8000/api",
  authCookieName: "token",
  protectedRoutes: ["/dashboard"],
};
