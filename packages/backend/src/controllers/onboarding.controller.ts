import { Request, Response } from 'express';
import { addLocationForAccount, createAccountAndLinkToUser } from '../services/onboarding.service';
export const completeOnboarding = async (req: Request, res: Response) => {
  try {
    const { userId, email, accountName, locationName, address, locationType  } = req.body;
    if (!userId || !accountName || !email) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    //שלב 1: יצירת חשבון
    const {accountId}  = await createAccountAndLinkToUser(userId, accountName, email);
    // שלב 2: הוספת מיקום
    const location = await addLocationForAccount(accountId, locationName, address, locationType);
    res.status(200).json({ success: true, accountId, locationId: location.locationId });
  } catch (err: any) {
    console.error('Onboarding Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};