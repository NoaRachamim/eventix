import { User } from "@eventix/shared";
import { postRequest,getRequest  } from "./apiServices";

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

export const registerWithGoogle = async (token: string) => {
  return postRequest<{ isNewUser: boolean }>("auth/google/register", { token });
};

export const getAuthenticatedUser = async (): Promise<User> => {
  const response = await getRequest<{ success: boolean; user: User }>("auth/user");
  if (response.success && response.user) return response.user;
  throw new Error("Failed to fetch user");
};
