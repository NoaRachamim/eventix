import { getWeeklyActiveAccounts } from "src/services/analytics.service";
import { Request, Response } from 'express';

export const analyticsController = {
    // GET /shabbat/analytics/weekly-active
    getWeeklyActiveAccounts: async (req: Request, res: Response) => {
        try {
            const count = await getWeeklyActiveAccounts();
            return res.status(200).json({ success: true, count });
        } catch (error: any) {
            console.error('[GET /shabbat/analytics/weekly-active] ❌', error.message || error);
            return res.status(500).json({ success: false, message: 'Internal server error' });
        }
    },
};
