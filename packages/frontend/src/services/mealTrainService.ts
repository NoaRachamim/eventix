 import { getRequest, postRequest } from './apiServices';
import { MealTrainResponse, MealTrains } from '@eventix/shared';
import { MealTrainWithDates, MealTrainWithRole } from '@eventix/shared/src';

//סילשתי כי לא היו בשימוש:
// import { c } from 'framer-motion/dist/types.d-Bq-Qm38R';
// import axios from 'axios';


const backendUrl = process.env.REACT_APP_BACKEND_URL;

 export const MealTrainService ={
    createMealTrain:async (mealTrainData: any): Promise<MealTrains> => {
        debugger
    const response = await postRequest<MealTrainResponse>(`${backendUrl}/api/meal_train/`, mealTrainData);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.error || 'Failed to create meal train');
  },

  getMyMealTrains: async (): Promise<MealTrainWithRole[]> => {
    const response = await getRequest<MealTrainWithRole[]>('/meal_train');
    console.log('MealTrainService getMyMealTrains response:', response);
    return response;
  },

  getMealTrainById: async (id: string): Promise<MealTrainWithDates | null> => {
    const response = await getRequest<MealTrainWithDates>(`/meal_train/${id}`);
    console.log('MealTrainService getMealTrainById response:', response);
    return response;
  },

  getMyMealForTrain: async (mealTrainId: string): Promise<any> => {
    const response = await getRequest(`/meal_train/my/${mealTrainId}`);
    console.log('MealTrainService getMyMealForTrain response:', response);
    return response;
  },

  sendThankYouEmails: async (mealTrainId: string): Promise<void> => {
    try {
      const response = await postRequest<{ message: string }>(`/meal_train/send-emails/${mealTrainId}`, {});
      if (response.message === 'Emails sent successfully') {
        console.log('Emails sent successfully');
      } else {
        throw new Error('Failed to send emails');
      }
    } catch (error) {
      console.error('Error sending thank you emails:', error);
      throw new Error('Failed to send thank you emails');
    }
  },

}
