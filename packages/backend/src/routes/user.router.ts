import { Router } from 'express';
import { usersController } from '../controllers/user.controller';

const router = Router();

router.post('/link-google', usersController.linkGoogleAccount);

export default router;
