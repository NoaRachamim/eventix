import { User } from '@eventix/shared';
import { getRequest, postRequest } from './apiServices';

interface UserResponse {
  success: boolean;
  user: User;      
  error?: string;
  message?: string; 
}

export const fetchAuthenticatedUser = async (): Promise<User> => {
  const response = await getRequest<UserResponse>('users/auth/user');
  console.log('Response from /users/auth/user:', response);

  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};

interface VerifyGoogleTokenResponse {
  success: boolean;
  error?: string;
  message?: string;
}



export const verifyGoogleToken = async (token: string): Promise<VerifyGoogleTokenResponse> => {
  return await postRequest<VerifyGoogleTokenResponse>('users/verifyGoogleToken', { token });
};
