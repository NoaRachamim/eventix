import { Router } from "express";
import { accountController } from "../controllers/accounts.controller";
import { authMiddleware } from '../middlewares/authMiddleware';

const router=Router();
router.get('/',  authMiddleware,accountController.getLocationsByUserId);
router.get('/:accountId', accountController.getCurrentUserAccountId);
router.get('/Location/:locationId', accountController.getLocationByLocationId);
router.put('/putLocation', authMiddleware, accountController.putLocation);
export default router;