import { defineMiddleware } from "astro:middleware";
import { getAuthCookie } from "./lib/auth/cookies";
import { config } from "./lib/config";

export const onRequest = defineMiddleware((context, next) => {
  const isProtected = config.protectedRoutes.some((path) =>
    context.url.pathname.startsWith(path),
  );

  if (isProtected) {
    const hasAuth = Boolean(getAuthCookie(context.cookies));
    if (!hasAuth) {
      return context.redirect("/auth/login");
    }
  }

  return next();
});
