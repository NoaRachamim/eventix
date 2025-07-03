import { Router } from 'express';
import { usersController} from '../controllers/users.controllers';
 import { AuthController } from '../controllers/auth.controller';

import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();

router.get('/:id', usersController.getUserById);
//router.get('/', authMiddleware, usersController.getAllUsers);
//router.post('/', usersController.createUser);




router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);
router.get('/:email', usersController.getUserByEmail);


router.post('/login', usersController.login); // Assuming you have a loginUser method in your controller
export default router;
