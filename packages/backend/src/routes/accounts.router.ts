import { Router } from "express";
import { accountController } from "../controllers/accounts.controller";
import { authMiddleware } from '../middlewares/authMiddleware';

const router=Router();
router.get('/',  authMiddleware,accountController.getLocationsByUserId);

export default router;