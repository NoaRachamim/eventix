import { Router } from "express";
import { accountController } from "../controllers/accounts.controller";

const router=Router();
router.get('/:account_id',accountController.getLocationsByAccountId);

export default router;