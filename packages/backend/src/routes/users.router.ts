import { Router } from 'express';
import { usersController } from '../controllers/users.controllers';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();
router.get('/:id', usersController.getUserById);
export default router;

