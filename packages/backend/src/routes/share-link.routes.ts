import { Router } from 'express';
import { shareLinkController } from '../controllers/share-link.controller';

const router = Router();

router.get('/by-token/:token', shareLinkController.getEventByToken);

export default router;
