import { Router } from 'express';
import { shareLinkController } from '../controllers/share-link.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { optionalAuthMiddleware } from '../middlewares/optionalAuth';

const router = Router();

router.get('/by-token/:token',optionalAuthMiddleware, shareLinkController.getEventByToken);

export default router;
