import type { User } from "./user";

export interface Author  {
  email: string;
  password: string;
}
export type AuthorLoginResponse = {
  access_token: string;
  user: User;
}