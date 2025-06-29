import { Router } from 'express';
<<<<<<< HEAD
import { userController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/link-google',  userController);

export default router;
=======
import { usersController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { getUserById } from '../services/user.service';
const router = Router();
// router.get('/me', authMiddleware, async (req, res) => {
//   const userId = req.userId;
//   const user = await getUserById(userId);
//   res.json({ success: true, data: user });
// });
router.get('/:id',authMiddleware, usersController.getUserById);

export default router;
>>>>>>> team2
