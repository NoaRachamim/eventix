import { postRequest } from "./apiServices";

interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  language: 'he' | 'en';
  dietaryRestrictions?: string[];
}

export const registerUser = async (payload: RegisterPayload) => {
  return postRequest("/auth/register", payload);
};
