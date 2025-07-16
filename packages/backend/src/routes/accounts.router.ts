import { Router } from "express";
import { accountController } from "../controllers/accounts.controller";

const router=Router();
router.get('/:user_id',accountController.getLocationsByUserId);

export default router;