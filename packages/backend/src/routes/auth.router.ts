import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
// import { authMiddleware } from '../middlewares/authMiddleware';




const router = Router();
router.post('/forgot-password', AuthController.forgotPassword);
router.post('/google/register', AuthController.googleRegister);
router.post('/google/check', AuthController.checkIfUserExists);
// הוספת הרישום הרגילה
router.post('/register', AuthController.register);

export default router;
