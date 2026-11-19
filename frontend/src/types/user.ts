import type { TodoInterface } from "./todo";

export interface UserInterface {
  id: string;
  name: string;
  email: string;
  todos?: TodoInterface[];
  created_at: string;
  updated_at: string;
}
