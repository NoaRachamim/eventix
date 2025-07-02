import express from "express";
import { dietaryRestrictionController } from "../controllers/dietaryRestricition.controller";

const router = express.Router();

router.get("/", dietaryRestrictionController.getAll); // /api/dietary-restrictions

export default router;
