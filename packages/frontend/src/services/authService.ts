import { User } from "@eventix/shared";
import { postRequest, getRequest } from "./apiServices";
import { jwtDecode } from 'jwt-decode'; // ✅ ייבוא נכון לגרסה 4.0.0

interface GoogleTokenPayload {
  email: string;
  name: string;
  picture: string;
  sub: string;
}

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
  const decoded = jwtDecode<GoogleTokenPayload>(token); // ✅ שימוש נכון בגרסה 4
  if (!decoded.picture) {
    throw new Error("No profile picture found in token");
  }
  return postRequest<{ isNewUser: boolean }>("auth/google/register", {
    token,
    profile_image: decoded.picture,
  });
};

export const getAuthenticatedUser = async (): Promise<User> => {
  const response = await getRequest<{ success: boolean; user: User }>("auth/user");
  if (response.success && response.user) return response.user;
  throw new Error("Failed to fetch user");
};
