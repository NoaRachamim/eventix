import { postRequest } from "./apiServices";

interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  language: 'he' | 'en';
}

export const registerUser = async (payload: RegisterPayload) => {
  return postRequest("/auth/register", payload);
};
