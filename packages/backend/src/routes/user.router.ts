import { Router } from 'express';
import { usersController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { getUserById } from '../services/user.service';
const router = Router();
// router.get('/me', authMiddleware, async (req, res) => {
//   const userId = req.userId;
//   const user = await getUserById(userId);
//   res.json({ success: true, data: user });
// });
// router.get('/:id',authMiddleware, usersController.getUserById);
router.get('/me', authMiddleware, usersController.getMe);

export default router;