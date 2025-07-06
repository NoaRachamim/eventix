import { Router } from 'express';
import { usersController } from '../controllers/users.controllers';
import { authMiddleware } from '../middlewares/authMiddleware';


const router = Router();

router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);
router.post('/login', usersController.login);
router.post('/changePassword', authMiddleware, usersController.changePassword);
router.get('/:email', usersController.getUserByEmail);


router.post('/login', usersController.login); // Assuming you have a loginUser method in your controller
export default router;