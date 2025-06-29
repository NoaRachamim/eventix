import { Router, Request, Response } from 'express';
import { handleMenuAction } from '../controllers/menuAction.controller';
import { postMenuAction } from '../controllers/menuAction.controller';

const router = Router();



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



