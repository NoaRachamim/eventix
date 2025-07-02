import { Router, Request, Response } from 'express';
import { handleMenuAction } from '../controllers/menuActions.controller';
import { postMenuAction } from '../controllers/menuActions.controller';
import { menuActionsController } from '../controllers/menuActions.controller';

const router = Router();



router.get('/', menuActionsController.getAllMenuActions);
router.get('/:id', menuActionsController.getMenuActionById);
router.get('/event-menu/:eventId', menuActionsController.getMenuActionsByEventId);
router.get('/createEditAndRemoveDishRoute/:eventId/:userId',menuActionsController.getAccessToEditOrRemove);

// router.post('/', postMenuAction);

router.post('/', (req: Request, res: Response) => {
  const { menuAction, userId } = req.body;

  console.log('התקבלה פעולה:', menuAction);

  if (!menuAction) {
    return res.status(400).send("אירוע לא סופק.");
  }

  handleMenuAction(req,res)
});

export default router;




