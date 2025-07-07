import { Router } from 'express';
import { usersController } from '../controllers/users.controllers';
import { AuthController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.put('/update/:id', usersController.updateUser);
router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);
router.get('/:email', usersController.getUserByEmail);
router.post('/register', AuthController.register);
 router.post('/login', AuthController.login); // עדיף שה-login יהיה ב-AuthController

router.post('/link-google', authMiddleware, usersController.linkGoogleAccount);
router.post('/unlink-google', authMiddleware, usersController.unlinkGoogle);

router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUserById);

export default router;