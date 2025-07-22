import { Request, Response } from 'express';
import { shabbatService } from '../services/shabbat.service';
import { JwtPayload } from '../middlewares/authMiddleware';
import { getSharedLocationsByUser, deleteLocationShare } from '../services/shabbat.service';

export const shabbatController = {
    getAllShabbat: async (req: Request & { user?: JwtPayload }, res: Response) => {
        try {
            const user = req.user as JwtPayload;
            let userId: string | undefined;

            if (user && user.userId) {
                userId = user.userId;
            } else {
                // userId = "ee340e39-a217-4e2b-9196-db98f2dea662"
                  console.error("No authenticated user in req.user. Cannot proceed without userId.");
            }

            if (!userId) {
                return res.status(401).json({ message: 'Unauthorized: User ID not found.' });
            }
           
            // הגדרת ברירות מחדל למקרה שהפרמטרים לא נשלחו או לא תקינים
            let limit = 4; 
            let offset = 0; 

            // קבלת ואימות 'limit' מפרמטרי השאילתה (query parameters)
            if (req.query.limit) {
                const parsedLimit = parseInt(req.query.limit as string, 10);
                if (!isNaN(parsedLimit) && parsedLimit > 0) {
                    limit = parsedLimit;
                } else {
                    console.warn('Invalid limit provided, using default (4).');
                }
            }

            // קבלת ואימות 'offset' מפרמטרי השאילתה
            if (req.query.offset) {
                const parsedOffset = parseInt(req.query.offset as string, 10);
                if (!isNaN(parsedOffset) && parsedOffset >= 0) { // offset יכול להיות 0
                    offset = parsedOffset;
                } else {
                    console.warn('Invalid offset provided, using default (0).');
                }
            }

            const shabbats = await shabbatService.getAllUpcomingShabbats(userId, limit, offset);
            return res.status(200).json(shabbats);

        } catch (error) {
            console.error('Error fetching all shabbats:', error);
            return res.status(500).json({ message: 'Failed to retrieve shabbat data', error: (error as Error).message });
        }
    },
     getMyLocationShares: async (req: Request & { user?: JwtPayload }, res: Response) => {
  try {
    // const userId = req.user?.userId;
    const userId = '5447af7a-a6be-485f-99b0-535fe25fb1f9';
    if (!userId) return res.status(401).json({ success: false, error: 'Missing user ID' });

    const shares = await getSharedLocationsByUser(userId);
    return res.status(200).json({ success: true, data: shares });
  } catch (error: any) {
    console.error('Error getting location shares:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
},

deleteMyLocationShare: async (req: Request & { user?: JwtPayload }, res: Response) => {
  try {
    const accountAId = req.user?.userId;
    const accountBId = req.params.accountBId;

    if (!accountAId || !accountBId)
      return res.status(400).json({ success: false, error: 'Missing user IDs' });

    await deleteLocationShare(accountAId, accountBId);
    return res.status(204).send();
  } catch (error: any) {
    console.error('Error deleting location share:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
};
