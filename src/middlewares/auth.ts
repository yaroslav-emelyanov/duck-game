import { redirect, type MiddlewareFunction } from "react-router";

export const notAuthMiddleware: MiddlewareFunction = async (_, next) => {
  const token = localStorage.getItem("token");

  if (token) {
    throw redirect("/rounds");
  }

  await next();
};

export const authMiddleware: MiddlewareFunction = async (_, next) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw redirect("/login");
  }

  await next();
};
