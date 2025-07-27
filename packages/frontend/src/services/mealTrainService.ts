import axios from 'axios';
import { getRequest, postRequest } from './apiServices';
import { MealTrainResponse, MealTrains } from '@eventix/shared/src';




 export const MealTrainService ={
    createMealTrain:async (mealTrainData: any): Promise<MealTrains> => {
        debugger
    const response = await postRequest<MealTrainResponse>(`http://localhost:3001/api/meal_train/`, mealTrainData);

  if (response.success && response.data) {
    return response.data;
  }
  
  throw new Error(response.error || 'Failed to create meal train');
}
}
