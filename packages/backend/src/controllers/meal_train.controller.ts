import { Request, Response } from 'express';
import { getMealTrainDatesByTrainId,getMealTrainWithVolunteers, getMealTrainsForUser, sendAdminReminder, sendParticipantsRemindersByPreference,getMealTrainById, getMealTrainDate, createMealTrain, sendMailToVolunteers} from '../services/meal_trains.service';
import { MealTrainResponse } from '@eventix/shared';
import fs from 'fs'
import { supabase } from '../services/database.service';
import { JwtPayload } from '@supabase/supabase-js';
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
createMealTrainController: async (req: Request & { user?: JwtPayload }, res: Response<MealTrainResponse>) => {
  console.log('req.body:', req.body);
console.log('req.file:', req.file);
  console.log("📸 File received:", req.file);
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

    if (!name || !address || !startDate || !endDate || !adminUserId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        data: null as any,
      });
    }


    let imagePath = null;

   if (req.file) {
  // קריאה לקובץ זמני מהמולטר
  const file = req.file;
  const buffer = await fs.promises.readFile(file.path);

  // צור שם קובץ ייחודי (אפשר לשמור בתיקייה מיוחדת)
  const sanitizedFileName = file.originalname
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w.-]/g, "_");
  const fileName = `event-thumbnails/${Date.now()}_${sanitizedFileName}`;

  // העלה לספריית אחסון (Supabase לדוגמה)
  const { error } = await supabase.storage
    .from('event-thumbnails')
    .upload(fileName, buffer, {
      contentType: file.mimetype,
    });

  if (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ success: false, error: 'Failed to upload image', data: null as any });
  }

  // מחק את הקובץ הזמני מהמחשב שלך
  await fs.promises.unlink(file.path);

  // שמור את הנתיב לשמירה ב-DB
  imagePath = fileName;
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
      Image: imagePath,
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
},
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
,getMealTrainById: async (req: Request, res: Response) => {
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
},
getWithVolunteers: async (req: Request, res: Response) => {
        try {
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
    },
     async getMealTrainDates(req: Request, res: Response) {
    try {
      const { mealTrainId } = req.params;
      const dates = await getMealTrainDatesByTrainId(mealTrainId);
      res.json(dates); // מחזירים את המערך של האובייקטים
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
}



