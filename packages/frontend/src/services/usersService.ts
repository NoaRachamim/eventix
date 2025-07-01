import { User } from '@eventix/shared';
import axios from 'axios';
import { getRequest, postRequest,putRequest } from './apiServices';
import exp from 'constants';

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
export const updateUser = async (id:string, name: string, email: string, language: string, dietary_restrictions_ids: string[]): Promise<boolean> => {

  try {
     const response = await putRequest<UserResponse>(`/users/update/${id}`, { name, email, language, dietary_restrictions_ids });
     console.log("Update response:", response);
    if (response.success) {
      return true;
    } else {
     
      throw new Error(response.error || 'Update failed');
    }
  } catch (error: any) {
    console.error("Update error:", error);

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
  //console.log('Response from /users/auth/user:', response);

  if (response.success && response.user) {
    return response.user;
  } else {
    throw new Error(response.error || response.message || 'Failed to fetch authenticated user');
  }
};

export const verifyGoogleToken = async (token: string): Promise<VerifyGoogleTokenResponse> => {
  return await postRequest<VerifyGoogleTokenResponse>('users/verifyGoogleToken', { token });
};
// פונקציה לשחזור סיסמה


export const linkGoogleAccount = async (token: string) => {
  const response = await axios.post('/api/users/link-google', { idToken: token }, { withCredentials: true });
  return response.data;
};

export const unlinkGoogleAccount = async () => {
  const response = await axios.post('/api/users/unlink-google', {}, { withCredentials: true });
  return response.data;
};