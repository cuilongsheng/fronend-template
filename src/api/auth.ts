import type { Author, AuthorLoginResponse } from "@/types/author";
import { http } from "../utils/request";
import type { User } from "@/types/user";

export const register = async (request: Author) =>
  await http.post<AuthorLoginResponse>('/auth/register', request, {
    skipAuth: true
  });

export const login = (request: Author) => {
  return http.post<AuthorLoginResponse>('/auth/login', request, {
    skipAuth: true
  });
}
export function refreshTokenApi() {
  return http.post<{ token: string }>('/auth/refresh', null, {
    skipAuth: true,
  });
}

export const getUserInfo = async () =>
  await http.get<User>('/auth/me');

