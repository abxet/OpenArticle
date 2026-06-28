import type { LoginData, RegisterData } from "../types/auth";
import api from "./api";
// import { LoginData, RegisterData } from "";

export const registerUser = async (
  data: RegisterData
) => {
  const response = await api.post(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginData
) => {
  const response = await api.post(
    "/auth/login",
    data
  );

  return response.data;
};