// import { Router } from 'express';
// import authController from '../controllers/auth.controller';

// const router = Router();

// router.post('/google/register', authController.googleRegister);

// export default router;
import { Router } from 'express';
import authController from '../controllers/auth.controller';




const router = Router();

router.post('/google/register', authController.googleRegister);
router.post('/google/check', authController.checkIfUserExists);
// הוספת הרישום הרגילה
router.post('/register', authController.register);

export default router;
