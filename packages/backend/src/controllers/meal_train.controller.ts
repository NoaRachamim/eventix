import { Request, Response } from 'express';
import { createMealTrain, getMealTrainsForUser } from '../services/meal_trains.sevice';
import { MealTrainResponse } from '@eventix/shared';
export const MealTrainController = {
 getMealTrains:async(req: Request, res: Response)=> {
  try {
    const userId = (req as any).user.userId;
    const mealTrains = await getMealTrainsForUser(userId);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
},
 createMealTrainController:async(req: Request, res: Response<MealTrainResponse>)=> {
  try {
    const {
      name,
      address,
      startDate,
      endDate,
    adults,
    childrens,
      dietaryInfo,
      deliveryTime,
      adminUserId,
   shareToken,
      createdAt,
      
    } = req.body;

    // בדיקה בסיסית של קלט
    if (!name || !address || !startDate || !endDate || !adminUserId) {
  return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        data: null as any,
      });;
    }

 
    const mealTrain = await createMealTrain({
        name,
      address,
      startDate,
      endDate,
    adults,
    childrens,
      dietaryInfo,
      deliveryTime,
      adminUserId,
      shareToken,
      createdAt,
    
      
    });

        return res.status(201).json({
      success: true,
      data: mealTrain,
    });
  } catch (error: any) {
    console.error('Error creating meal train:', error);
     return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error',
      data: null as any,
    });
  }
}

}