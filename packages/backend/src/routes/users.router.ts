import { Router } from 'express';
<<<<<<< HEAD
import { usersController } from '../controllers/users.controllers';
import { authMiddleware } from '../middlewares/authMiddleware';


const router = Router();

router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);
router.get('/:email', usersController.getUserByEmail);


router.post('/login', usersController.login); // Assuming you have a loginUser method in your controller
router.post('/link-google', authMiddleware, usersController.linkGoogleAccount)
router.post('/unlink-google', authMiddleware, usersController.unlinkGoogle);
=======
import { usersController } from '../controllers/users.controller';

const router = Router();

router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUserById);
>>>>>>> main

export default router;