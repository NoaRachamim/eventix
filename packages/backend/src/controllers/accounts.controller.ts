import { Request, Response } from "express";
import { accountsService } from "../services/accounts.service";
import { JwtPayload } from '../middlewares/authMiddleware';
import { put } from "axios";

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
    },
    getCurrentUserAccountId: async (req: Request, res: Response) => {
        try {
            const userId = req.params.accountId;

            if (!userId) {
                return res.status(400).json({ message: 'Bad Request: Missing user ID.' });
            }

            const accountName = await accountsService.getCurrentUserAccountId(userId);
            return res.status(200).json({ accountName });
        } catch (error) {
            console.error('error in controller', error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message });
        }
    },

    getLocationByLocationId: async (req: Request, res: Response) => {
        try {
            const  location_id  = req.params.locationId;
            if (!location_id) {
                return res.status(400).json({ message: 'Bad Request: location_id is required.' });
            }
            const locationName = await accountsService.getLocationByLocationId(location_id);
            return res.status(200).json({ locationName });
        } catch (error) {
            console.error('error in controller', error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message });
        }
    },
    putLocation: async (req: Request, res: Response) => {
        try {
            const { account_a_id, locationAId, account_b_id, locationBId } = req.body;

            if (!account_a_id || !locationAId || !account_b_id || !locationBId) {
                return res.status(400).json({ message: 'Bad Request: Missing required fields.' });
            }

            await accountsService.putLocation(account_a_id, locationAId, account_b_id, locationBId);
            return res.status(200).json({ message: 'Location connection created successfully.' });
        } catch (error) {
            console.error('error in controller', error);
            return res.status(500).json({ message: 'Internal server error', error: (error as Error).message });
        }
    }
};
