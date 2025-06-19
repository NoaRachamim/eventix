import { Request, Response } from 'express';
import { getEventByShareToken } from '../services/share-link.service';

export const shareLinkController = {
  getEventByToken: async (req: Request, res: Response) => {
    const { token } = req.params;

    try {
      const result = await getEventByShareToken(token);

      if ('error' in result) {
        return res.status(result.status).json({ success: false, error: result.error });
      }

      return res.json({
        success: true,
        data: {
          eventPreview: result.event,
          accessLevel: result.accessLevel,
        },
      });
    } catch (error: any) {
      console.error('Unexpected error:', error);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },
};
