import { Request, Response } from "express";
import { accountsService } from "../services/accounts.service";
import { JwtPayload } from '../middlewares/authMiddleware';

export const accountController = {
    getLocationsByUserId: async (req: Request & { user?: JwtPayload }, res: Response) => {
        try {
            const user = req.user as JwtPayload;
            let userId: string | undefined;

            if (user && user.userId) {
                userId = user.userId;
            } else {
                console.error("No authenticated user in req.user. Cannot proceed without userId.");
            }

            if (!userId) {
                return res.status(401).json({ message: 'Unauthorized: User ID not found.' });
            }

            const locations = await accountsService.getLocationsByUserId(userId);
            return res.status(200).json(locations);
        } catch (error) {
            console.error('error in controller', error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message });
        }
    }
};
