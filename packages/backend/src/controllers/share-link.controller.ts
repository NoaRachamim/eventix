import { Request, Response } from 'express';
import { getEventByShareToken } from '../services/share-link.service';
import { authMiddleware } from '../middlewares/authMiddleware';


interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email?: string;
  };
}
export const shareLinkController = {
  getEventByToken: async (req: AuthenticatedRequest, res: Response) => {
    console.log("from controller")
    const { token } = req.params;
    const userId = req.user?.userId;

    try {
      //const result = await getEventByShareToken(token);
      const result = await getEventByShareToken(token, userId);

      if ('error' in result) {
        return res.status(result.status).json({ success: false, error: result.error });
      }

      return res.json({
        success: true,
        data: {
          eventPreview: result.event,
          accessLevel: result.accessLevel,
          isAuthenticated: result.isAuthenticated,
        },
      });
    } catch (error: any) {
      console.error('Unexpected error:', error);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },
};
