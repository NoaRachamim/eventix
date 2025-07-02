import { Router } from 'express';
import { usersController } from '../controllers/users.controllers';
import { authMiddleware } from '../middlewares/authMiddleware';


const router = Router();

router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.get('/users/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);
router.get('/:email', usersController.getUserByEmail);
router.get('/user', authMiddleware, usersController.getAuthenticatedUser);

router.post('/login', usersController.login); // Assuming you have a loginUser method in your controller
router.post('/link-google', authMiddleware, usersController.linkGoogleAccount)
router.post('/unlink-google', authMiddleware, usersController.unlinkGoogle);

export default router;