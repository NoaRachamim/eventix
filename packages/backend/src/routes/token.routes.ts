import { Router } from 'express';
import { tokenController } from '../controllers/token.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { authController } from '../controllers/auth.controller';
const router = Router();

router.get('/test-token', tokenController.getTestToken);
router.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` })   } ) ;
export default router;
