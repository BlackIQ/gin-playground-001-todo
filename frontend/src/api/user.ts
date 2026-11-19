import API from "./index";

import type { UserInterface } from "../types/user";

const baseURL = "/users";

export async function getMe(): Promise<UserInterface> {
  const response = await API.get<UserInterface>(`${baseURL}/me`);

  return response.data;
}
