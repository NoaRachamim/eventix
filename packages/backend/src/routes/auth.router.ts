import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
// import { authMiddleware } from '../middlewares/authMiddleware';




const router = Router();
router.get('/user', authMiddleware, AuthController.getAuthenticatedUser);

router.post('/google/register',  authMiddleware, AuthController.googleRegister);

router.post('/google/check', AuthController.checkIfUserExists);
// הוספת הרישום הרגילה
router.post('/register', AuthController.register);

export default router;
