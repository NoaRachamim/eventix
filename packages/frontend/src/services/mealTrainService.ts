import axios from 'axios';
import { getRequest, postRequest } from './apiServices';
import { MealTrainResponse, MealTrains } from '@eventix/shared';


const backendUrl = process.env.REACT_APP_BACKEND_URL;

 export const MealTrainService ={
    createMealTrain:async (mealTrainData: any): Promise<MealTrains> => {
        debugger
    const response = await postRequest<MealTrainResponse>(`${backendUrl}/api/meal_train/`, mealTrainData);

  if (response.success && response.data) {
    return response.data;
  }
  
  throw new Error(response.error || 'Failed to create meal train');
}
}
