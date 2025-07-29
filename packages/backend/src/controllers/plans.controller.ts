import { Request, Response } from 'express';
import { statisticsService } from '../services/plans.services';

export const getPlansThisWeek={
  getPlansThisWeek: async (req: Request, res: Response) => {
  try {
    const count = await statisticsService.getPlansCountForThisWeek();
    res.json({ count });
  } catch (error) {
    console.error('Error in getPlansThisWeek controller:', error);
    res.status(500).json({ error: 'Failed to fetch plans count for this week' });
  }
}
};


