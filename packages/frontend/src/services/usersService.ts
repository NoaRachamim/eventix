import { User } from '@eventix/shared';
import apiService from './apiServices';

interface UserResponse {
  success: boolean;
  user: User;      
  error?: string;
  message?: string; 
}

interface VerifyGoogleTokenResponse {
  success: boolean;
  error?: string;
  message?: string;
}

export const fetchAuthenticatedUser = async (): Promise<User> => {
  const response = await apiService.getRequest<UserResponse>('users/auth/user');
  console.log('Response from /users/auth/user:', response);

  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};

export const verifyGoogleToken = async (token: string): Promise<VerifyGoogleTokenResponse> => {
  return await apiService.postRequest<VerifyGoogleTokenResponse>('users/verifyGoogleToken', { token });
};
