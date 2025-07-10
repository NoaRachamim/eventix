import { Router } from 'express';
import { userActinityController } from '../controllers/user_activity.controller';

const router: Router = Router();

router.post('/add', userActinityController.addUserActivity);

export default router;