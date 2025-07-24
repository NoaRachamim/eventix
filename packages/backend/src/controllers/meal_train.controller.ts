import { Request, Response } from 'express';
import { getMealTrainById, getMealTrainDate, getMealTrainsForUser, sendMailToVolunteers } from '../services/meal_train.service';
export const MealTrainController = {
 getMealTrains:async(req: Request, res: Response)=> {
  try {
    const userId = (req as any).user.userId;
     const userRole= (req as any).user.role;
    const mealTrains = await getMealTrainsForUser(userId, userRole);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
}
,
getMealTrainById: async (req: Request, res: Response) => {
try
 {    
// מהאימות      
const mealTrainId= req.params.mealTrainId;
const mealTrain = await getMealTrainById(mealTrainId);     
if (! mealTrain) {
        return res.status(404).json({ message: ' mealTrain not found' });
      }
      res.json( mealTrain);
    } 
catch
 (error) {
      console.error(error); res.status(500).json({ message: 'Server error' });}
},
getMyMealTrainById: async (req: Request, res: Response) => {
try
 {    
// מהאימות      
const mealTrainId= req.params.mealTrainId;
 const userId = (req as any).user.userId;
const mealTrain = await getMealTrainDate(userId,mealTrainId);     
if (! mealTrain) {
        return res.status(404).json({ message: ' mealTrain not found' });
      }
      res.json( mealTrain);
    } 
catch
 (error) {
      console.error(error); res.status(500).json({ message: 'Server error' });}
}
,
sendMailToVolunteers: async (req: Request, res: Response) => {
  try {
    const mealTrainId = req.params.mealTrainId;
      await sendMailToVolunteers(mealTrainId);
   
      res.status(200).json({ message: 'Emails sent successfully' });
  
    
  } catch (error) {
    console.error("error",error);
    res.status(500).json({ message: 'Server error' });
  }
}



}
