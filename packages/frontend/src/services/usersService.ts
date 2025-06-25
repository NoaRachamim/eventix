import { User } from '@eventix/shared';
import { getRequest } from './apiServices';
import { postRequest } from './apiServices';
interface UserResponse {
  success: boolean;
  user: User;
  error?: string;
  message?: string;
}
export const loginUser = async (email: string, password: string): Promise<User> => {
  const response = await postRequest<UserResponse>('users/auth/login', { email, password });
  console.log('Response from /users/auth/login:', response);
  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to log in');
  }
};


export const fetchAuthenticatedUser = async (): Promise<User> => {
  const response = await getRequest<UserResponse>('users/auth/user');
  console.log('Response from /users/auth/user:', response);
  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};