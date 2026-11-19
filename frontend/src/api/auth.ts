import API from "./index";

import type {
  SigninRequest,
  SignupRequest,
  TokenResponse,
} from "../types/auth";

const baseURL = "/auth";

export async function register(data: SignupRequest): Promise<TokenResponse> {
  const response = await API.post<TokenResponse>(`${baseURL}/register`, data);

  return response.data;
}

export async function login(data: SigninRequest): Promise<TokenResponse> {
  const response = await API.post<TokenResponse>(`${baseURL}/login`, data);

  return response.data;
}
