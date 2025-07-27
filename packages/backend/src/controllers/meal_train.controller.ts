import { Request, Response } from 'express';
import { getMealTrainById, getMealTrainDate, getMealTrainsForUser,getMealTrainWithVolunteers } from '../services/meal_train.service';
export const MealTrainController = {
    getMealTrains: async (req: Request, res: Response) => {
        try {
            const userId = (req as any).user.userId;
            const mealTrains = await getMealTrainsForUser(userId);
            res.json(mealTrains);
        } catch (err) {
            res.status(500).json({ error: (err as Error).message });
        }
    }
    ,
    getMealTrainById: async (req: Request, res: Response) => {
        try {
            // מהאימות      
            const mealTrainId = req.params.mealTrainId;
            const mealTrain = await getMealTrainById(mealTrainId);
            if (!mealTrain) {
                return res.status(404).json({ message: ' mealTrain not found' });
            }
            res.json(mealTrain);
        }
        catch
        (error) {
            console.error(error); res.status(500).json({ message: 'Server error' });
        }
    },
    getMyMealTrainById: async (req: Request, res: Response) => {
        try {
            // מהאימות      
            const mealTrainId = req.params.mealTrainId;
            const userId = (req as any).user.userId;
            const mealTrain = await getMealTrainDate(userId, mealTrainId);
            if (!mealTrain) {
                return res.status(404).json({ message: ' mealTrain not found' });
            }
            res.json(mealTrain);
        }
        catch
        (error) {
            console.error(error); res.status(500).json({ message: 'Server error' });
        }
    },
    getWithVolunteers: async (req: Request, res: Response) => {
        try {
            console.log('-----------------------------------!!!!!!!!!!!!!!!!!!!!!-------------------');
            const token = req.cookies.accessToken;

            if (!token) {
                return res.status(401).json({ error: 'Missing token' });
            }

            const count = await getMealTrainWithVolunteers();
            res.status(200).json({ count });

        } catch (error: any) {
            console.error('Error fetching meal train data:', error);
            res.status(500).json({ error: 'Failed to fetch meal train data' });
        }
    }
}


