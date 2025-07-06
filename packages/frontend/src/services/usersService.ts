import { User } from '@eventix/shared';
import { getRequest, postRequest } from './apiServices';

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

export interface UserProfile {
  fullName: string;
  email: string;
  language: string;
  dietaryRestrictions: string[];
  // שדות נוספים לפי השרת
}
interface ChangePasswordResponse {
    success: boolean;
    error?: string;
    message?: string;
}

export const changePassword = async (userId: string, oldPassword: string, newPassword: string): Promise<ChangePasswordResponse> => {
    return await postRequest<ChangePasswordResponse>('users/changePassword', { userId, oldPassword, newPassword });
};

export const loginUser = async (email: string, password: string): Promise<boolean> => {
  try {
    const response = await postRequest<UserResponse>('users/login', { email, password });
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



// export const getMyProfile = async (): Promise<UserProfile> => {
//   const response = await getRequest<UserResponse>('users/me');
//   console.log('Response from /users/me:', response);

//   if (response.success && response.user) {
//     // return response.user;
//   } else {
//     throw new Error(response.error || response.message || 'Failed to fetch user profile');
//   }
// };

export const fetchAuthenticatedUser = async (): Promise<User> => {
  debugger;
  const response = await getRequest<UserResponse>('users/auth/user');
  console.log('Response from /users/auth/user:', response);

  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};

export const verifyGoogleToken = async (token: string): Promise<VerifyGoogleTokenResponse> => {
  return await postRequest<VerifyGoogleTokenResponse>('users/verifyGoogleToken', { token });
};
