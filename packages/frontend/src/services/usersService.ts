import { User } from '@eventix/shared';
import { getRequest } from './apiServices';
import { postRequest } from './apiServices';
interface UserResponse {
  success: boolean;
  user?: UserProfile;  // שדה user במקום data
  error?: string;
  message?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  language: string;
  dietaryRestrictions: string[];
  // שדות נוספים לפי השרת
}
export const loginUser = async (email: string, password: string): Promise<boolean> => {
  try {
    const response = await postRequest<UserResponse>('auth/login', { email, password });
    if (response.success) {
      return true;
    } else {
      throw new Error(response.error || 'Login failed');
    }
  } catch (error: any) {
    console.error("Login error:", error);

    if (error.response && error.response.data && error.response.data.error) {
      throw new Error(error.response.data.error);
    }

    throw new Error('Something went wrong');
  }
};



export const getMyProfile = async (): Promise<UserProfile> => {
  const response = await getRequest<UserResponse>('users/me');
  console.log('Response from /users/me:', response);

  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch user profile');
  }
};

export const fetchAuthenticatedUser = async (): Promise<User> => {
  const response = await getRequest<UserResponse>('users/auth/user');
  console.log('Response from /users/auth/user:', response);

  if (response.success && response.user !== undefined && response.user !== null) {
    return response.user as unknown as User;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};