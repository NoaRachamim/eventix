// import { Request, Response } from 'express';
// import { addMealTrainDateService, getMealTrainById, getMealTrainDatesByTrainId, getMealTrainsForUser } from '../services/meal_train.service';
// import {getMealTrainWithVolunteers,  sendAdminReminder, sendParticipantsRemindersByPreference,getMealTrainDate, createMealTrain, sendMailToVolunteers} from '../services/meal_trains.service';
// import { MealTrainResponse } from '@eventix/shared';
// export const MealTrainController = {
//   getMealTrains: async (req: Request, res: Response) => {
//     try {
//       const userId = (req as any).user.userId;
//       const userRole = (req as any).user.role;
//       const mealTrains = await getMealTrainsForUser(userId, userRole);
//       res.json(mealTrains);
//     } catch (err) {
//       res.status(500).json({ error: (err as Error).message });
//     }
//   },
// ///
//   getMealTrainById: async (req: Request, res: Response) => {
//     try {
//       const { id } = req.params;
//       const mealTrain = await getMealTrainById(id);
//       res.json(mealTrain);
//     } catch (err) {
//       res.status(500).json({ error: (err as Error).message });
//     }
//   }
//   , getMealTrainDates: async (req: Request, res: Response) => {
//     try {
//       const { mealTrainId } = req.params;
//       const dates = await getMealTrainDatesByTrainId(mealTrainId);
//       // מחזירים רק את מערך התאריכים ללקוח
//       console.log('dates:', dates);
//       res.json(dates);
//     } catch (err) {
//       res.status(500).json({ error: (err as Error).message });
//     }
//   }
//   ,
//  addMealTrainDateController:async(req: Request, res: Response) =>{
//   try {
//     console.log('📥 Controller got request');
//     const { id } = req.params;
//     console.log('📥 Meal Train Date ID:', id);
//     const { date, volunteer_name, meal_description, reminder_days,notes,volunteer_user_id,meal_train_id } = req.body;

//     await addMealTrainDateService(id, { date, volunteer_name, meal_description, reminder_days , notes, volunteer_user_id, meal_train_id });
//     res.status(200).json({ success: true });
//   } catch (error) {
//     console.error('Error in controller:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// }


// }

// //////
// ,
//   createMealTrainController: async (req: Request, res: Response<MealTrainResponse>) => {
//     try {
//       const {
//         name,
//         address,
//         startDate,
//         endDate,
//         adults,
//         childrens,
//         dietaryInfo,
//         deliveryTime,
//         adminUserId,
//         shareToken,
//         createdAt,

//       } = req.body;

//       // בדיקה בסיסית של קלט
//       if (!name || !address || !startDate || !endDate || !adminUserId) {
//         return res.status(400).json({
//           success: false,
//           error: 'Missing required fields',
//           data: null as any,
//         });;
//       }


//       const mealTrain = await createMealTrain({
//         name,
//         address,
//         startDate,
//         endDate,
//         adults,
//         childrens,
//         dietaryInfo,
//         deliveryTime,
//         adminUserId,
//         shareToken,
//         createdAt,
//       });

//       return res.status(201).json({
//         success: true,
//         data: mealTrain,
//       });
//     } catch (error: any) {
//       console.error('Error creating meal train:', error);
//       return res.status(500).json({
//         success: false,
//         error: error.message || 'Internal server error',
//         data: null as any,
//       });
//     }
//   },
// getWithVolunteers: async (req: Request, res: Response) => {
//         try {
//             console.log('-----------------------------------!!!!!!!!!!!!!!!!!!!!!-------------------');
//             const token = req.cookies.accessToken;
// console.log('Token from cookies:', token);
//             if (!token) {
//                 return res.status(401).json({ error: 'Missing token' });
//             }

//             const count = await getMealTrainWithVolunteers();
//             res.status(200).json({ count });

//         } catch (error: any) {
//             console.error('Error fetching meal train data:', error);
//             res.status(500).json({ error: 'Failed to fetch meal train data' });
//         }
//     },

//   getMealTrainById: async (req: Request, res: Response) => {
//     try {
//       // מהאימות      
//       const mealTrainId = req.params.mealTrainId;
//       const mealTrain = await getMealTrainById(mealTrainId);
//       if (!mealTrain) {
//         return res.status(404).json({ message: ' mealTrain not found' });
//       }
//       res.json(mealTrain);
//     }
//     catch
//     (error) {
//       console.error(error); res.status(500).json({ message: 'Server error' });
//     }
//   },
//   getMyMealTrainById: async (req: Request, res: Response) => {
//     try {
//       // מהאימות      
//       const mealTrainId = req.params.mealTrainId;
//       const userId = (req as any).user.userId;
//       const mealTrain = await getMealTrainDate(userId, mealTrainId);
//       if (!mealTrain) {
//         return res.status(404).json({ message: ' mealTrain not found' });
//       }
//       res.json(mealTrain);
//     }
//     catch
//     (error) {
//       console.error(error); res.status(500).json({ message: 'Server error' });
//     }
//   },
//   sendMailToVolunteers: async (req: Request, res: Response) => {
//     try {
//       const mealTrainId = req.params.mealTrainId;
//       await sendMailToVolunteers(mealTrainId);

//       res.status(200).json({ message: 'Emails sent successfully' });


//     } catch (error) {
//       console.error("error", error);
//       res.status(500).json({ message: 'Server error' });
//     }
//   },
//   // // תזכורת למנהל
//   // async sendAdminReminder(req: Request, res: Response) {
//   //   try {

//   //     await sendAdminReminder();
//   //     res.json({ success: true });
//   //   } catch (error: any) {
//   //     res.status(500).json({ success: false, error: error.message });
//   //   }
//   // },

//   // // תזכורת למשתתף
//   // async sendParticipantReminder(req: Request, res: Response) {
//   //   try {

//   //     await sendParticipantsRemindersByPreference();
//   //     res.json({ success: true });
//   //   } catch (error: any) {
//   //     res.status(500).json({ success: false, error: error.message });
//   //   }
//   // },

//   async getMealTrainDates(req: Request, res: Response) {
//     try {
//       const { mealTrainId } = req.params;
//       const dates = await getMealTrainDatesByTrainId(mealTrainId);
//       res.json(dates); // מחזירים את המערך של האובייקטים
//     } catch (err) {
//       res.status(500).json({ error: (err as Error).message });
//     }
//   }
// }
// >>>>>>> main






import { Request, Response } from 'express';
import { getMealTrainDatesByTrainId, getMealTrainWithVolunteers, getMealTrainsForUser, sendAdminReminder, sendParticipantsRemindersByPreference, getMealTrainById, getMealTrainDate, createMealTrain, sendMailToVolunteers } from '../services/meal_trains.service';
import { MealTrainResponse } from '@eventix/shared';
import { addMealTrainDateService } from 'src/services/meal_train.service';
export const MealTrainController = {
  getMealTrainById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const mealTrain = await getMealTrainById(id);
      res.json(mealTrain);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
  , getMealTrainDates: async (req: Request, res: Response) => {
    try {
      const { mealTrainId } = req.params;
      const dates = await getMealTrainDatesByTrainId(mealTrainId);
      // מחזירים רק את מערך התאריכים ללקוח
      console.log('dates:', dates);
      res.json(dates);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
  ,
  addMealTrainDateController: async (req: Request, res: Response) => {
    try {
      console.log('📥 Controller got request');
      const { id } = req.params;
      console.log('📥 Meal Train Date ID:', id);
      const { date, volunteer_name, meal_description, reminder_days, notes, volunteer_user_id, meal_train_id } = req.body;

      await addMealTrainDateService(id, { date, volunteer_name, meal_description, reminder_days, notes, volunteer_user_id, meal_train_id });
      res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error in controller:', error);
      res.status(500).json({ error: 'Something went wrong' });
    }
  }
  ,

  getMealTrains: async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const userRole = (req as any).user.role;
      const mealTrains = await getMealTrainsForUser(userId, userRole);
      res.json(mealTrains);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  },
  createMealTrainController: async (req: Request, res: Response<MealTrainResponse>) => {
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
        photo: '',
        peopleCount: 0,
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
  getWithVolunteers: async (req: Request, res: Response) => {
    try {
      console.log('-----------------------------------!!!!!!!!!!!!!!!!!!!!!-------------------');
      const token = req.cookies.accessToken;
      console.log('Token from cookies:', token);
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
  // getMealTrainById: async (req: Request, res: Response) => {
  //   try {
  //     // מהאימות
  //     const mealTrainId = req.params.mealTrainId;
  //     const mealTrain = await getMealTrainById(mealTrainId);
  //     if (!mealTrain) {
  //       return res.status(404).json({ message: ' mealTrain not found' });
  //     }
  //     res.json(mealTrain);
  //   }
  //   catch
  //   (error) {
  //     console.error(error); res.status(500).json({ message: 'Server error' });
  //   }
  // },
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
  sendMailToVolunteers: async (req: Request, res: Response) => {
    try {
      const mealTrainId = req.params.mealTrainId;
      await sendMailToVolunteers(mealTrainId);
      res.status(200).json({ message: 'Emails sent successfully' });
    } catch (error) {
      console.error("error", error);
      res.status(500).json({ message: 'Server error' });
    }
  },
  // // תזכורת למנהל
  // async sendAdminReminder(req: Request, res: Response) {
  //   try {
  //     await sendAdminReminder();
  //     res.json({ success: true });
  //   } catch (error: any) {
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // },
  // // תזכורת למשתתף
  // async sendParticipantReminder(req: Request, res: Response) {
  //   try {
  //     await sendParticipantsRemindersByPreference();
  //     res.json({ success: true });
  //   } catch (error: any) {
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // },
  // async getMealTrainDates(req: Request, res: Response) {
  //   try {
  //     const { mealTrainId } = req.params;
  //     const dates = await getMealTrainDatesByTrainId(mealTrainId);
  //     res.json(dates); // מחזירים את המערך של האובייקטים
  //   } catch (err) {
  //     res.status(500).json({ error: (err as Error).message });
  //   }
  // }
}





