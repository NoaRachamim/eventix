// import { Request, Response } from 'express';
 import { addLocationForAccount, createAccountAndLinkToUser } from '../services/onboarding.service';
// export const completeOnboarding = async (req: Request, res: Response) => {
//   try {
//     const { userId, email, accountName, locationName, address, locationType, additionalLocations  } = req.body;
//     if (!userId || !accountName || !email) {
//       return res.status(400).json({ success: false, message: 'Missing required fields' });
//     }
//     //שלב 1: יצירת חשבון
//     const {accountId}  = await createAccountAndLinkToUser(userId, accountName, email);
//     // שלב 2: הוספת מיקום ראשי
//     const location = await addLocationForAccount(accountId, HomeLocation, locationType);
//     // הוספת מיקומים נוספים (אם יש)
//     if (Array.isArray(additionalLocations)) {
//       for (const loc of additionalLocations) {
//         await addLocationForAccount(accountId, loc.name, loc.address, loc.locationType);
//       }
//     }
//     res.status(200).json({ success: true, accountId, locationId: location.locationId });
//   } catch (err: any) {
//     console.error('Onboarding Error:', err.message);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };
import { Request, Response } from 'express';
//import { createAccountAndLinkToUser } from '../services/account.service';
//import { addLocationForAccount } from '../services/location.service';
export const completeOnboarding = async (req: Request, res: Response) => {
  try {
    const {
      userId,
      email,
      accountName,
      homeLocation, // 👈 שינוי כאן
      locationType,
      additionalLocations,
    } = req.body;

    if (!userId || !accountName || !email) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const { accountId } = await createAccountAndLinkToUser(userId, accountName, email);

    const location = await addLocationForAccount(accountId, homeLocation, locationType); 

    if (Array.isArray(additionalLocations)) {
      for (const loc of additionalLocations) {
        const additionalLocation = { name: loc.name, address: loc.address };
        await addLocationForAccount(accountId, additionalLocation, loc.locationType);
      }
    }

    res.status(200).json({ success: true, accountId, locationId: location.locationId });
  } catch (err: any) {
    console.error('Onboarding Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};