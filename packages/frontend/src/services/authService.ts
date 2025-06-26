import axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';
import { getRequest } from './apiServices';
import { User as FullUser  } from '@eventix/shared';



// types לבדוק האם להכניס את זה כטיפוס מוגדר ב 

export type User = Pick<FullUser, 'id' | 'name' | 'email'>;


interface UserResponse {
    success: boolean;
    data: User;
    error?: string;
  }
  
  export const fetchUser = async (): Promise<User> => {
    const response = await getRequest<UserResponse>('/auth/user');
  
    if (response.success && response.data) {
      return response.data;
    } else {
      throw new Error(response.error || 'משתמש לא מחובר');
    }
  };
  