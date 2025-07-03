import { Router } from 'express';
import { menuActionsController } from '../controllers/menuActions.controller';

const router = Router();
router.get('/', menuActionsController.getAllMenuActions);
router.get('/:id', menuActionsController.getMenuActionById);
router.get('/event-menu/:eventId', menuActionsController.getMenuActionsByEventId);
router.get('/createEditAndRemoveDishRoute/:eventId/:userId',menuActionsController.getAccessToEditOrRemove);

export default router;