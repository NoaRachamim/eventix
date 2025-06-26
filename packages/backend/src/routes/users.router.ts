import { Router } from 'express';
import { updateUserController } from '../controllers/users.controllers';

const router = Router();router.put('/update/:id', updateUserController);

export default router;