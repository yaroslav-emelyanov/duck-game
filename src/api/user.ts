import { createCookie } from "../utils/create-cookie";

export type Role = "SURVIVOR" | "NIKITA" | "ADMIN";

export interface User {
  username: string;
  role: Role;
}

type MeResponse = User;

export const me = async () => {
  const response = await fetch(`/api/v1/auth/me`, {
    method: "GET",
    credentials: "include",
    headers: {
      Cookie: createCookie("token", localStorage.getItem("token")!),
    },
  });

  const json = await response.json();

  return json as MeResponse;
};

interface LoginData {
  password: string;
  username: string;
}

interface LoginResponse {
  username: string;
  role: Role;
  token: string;
}

interface ErrorResponse {
  message: string;
}

export const login = async (data: LoginData) => {
  const response = await fetch(`/api/v1/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error((json as ErrorResponse).message);
  }

  return json as LoginResponse;
};

interface LogoutResponse {
  success: boolean;
}

export const logout = async () => {
  const response = await fetch(`/api/v1/auth/logout`);

  const json = await response.json();

  return json as LogoutResponse;
};
