import { Router, Request, Response } from 'express';
import { handleMenuAction } from '../controllers/menuActions.controller';
import { postMenuAction } from '../controllers/menuActions.controller';
import { menuActionsController } from '../controllers/menuActions.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();



router.get('/', menuActionsController.getAllMenuActions);
router.get('/:id', menuActionsController.getMenuActionById);
router.get('/event-menu/:eventId', menuActionsController.getMenuActionsByEventId);
<<<<<<< HEAD
router.get('/createEditAndRemoveDishRoute/:eventId/:userId',menuActionsController.getAccessToEditOrRemove)
=======
<<<<<<< HEAD
router.get('/createEditAndRemoveDishRoute/:eventId/:userId',menuActionsController.getAccessToEditOrRemove);
router.post('/', (req: Request, res: Response) => {
    const { menuAction } = req.body;
    if (!menuAction) {
      return res.status(400).send("אירוע לא סופק.");
    }
    handleMenuAction(req,res)
  });
=======
>>>>>>> team1

//router.post('/',authMiddleware ,postMenuAction);

router.post('/', (req: Request, res: Response) => {
  const { menuAction } = req.body;

  console.log('התקבלה פעולה:', menuAction);

  if (!menuAction) {
    return res.status(400).send("אירוע לא סופק.");
  }

  handleMenuAction(req,res)
});

<<<<<<< HEAD
=======
>>>>>>> 75fdcf941577fed75f5a6f112c93c3641d87b753
>>>>>>> team1
export default router;




