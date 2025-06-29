// controllers/menuActions.controller.ts

import { Request, Response } from 'express';
import {
  addCategory, removeCategory, updateCategory,
  addDish, updateDish, removeDish,
  assignDish, unassignDish,moveItem
} from "../services/menuActions.service";
import { MenuAction } from "@eventix/shared";
import { addMenuAction } from '../services/menuActions.service';

interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email?: string;
  };
}


export const postMenuAction = async (req: AuthenticatedRequest, res: Response) => {
  // try {
  //   // קליטת הנתונים שהגיעו מהקליינט
  //   const { menuAction } = req.body;

  //   // קליטת ה־access token מה־Authorization header
  //   const authHeader = req.headers.authorization;
  //   if (!authHeader) {
  //     return res.status(401).json({ error: 'Missing Authorization header' });
  //   }

  //   const token = authHeader.split(' ')[1]; // Bearer <token>

  //   // שולחת ל־service שיכניס את זה ל־Supabase
  //   const result = await addMenuAction(menuAction, token);

  //   if (result.error) {
  //     return res.status(400).json({ error: result.error.message });
  //   }

  //   return res.status(201).json(result.data);
  // } catch (err) {
  //   console.error('Error in postMenuAction:', err);
  //   return res.status(500).json({ error: 'Server error' });
  // }
};



export async function handleMenuAction(req: AuthenticatedRequest, res: Response) {
  const { menuAction, userId } = req.body;

  console.log('התקבלה פעולה:', menuAction);

  if (!menuAction) {
    return res.status(400).send("אירוע לא סופק.");
  }

  try {
    switch (menuAction.actionType) {
      case 'add_category':
        await addCategory(menuAction);
        res.send(`הקטגוריה ${menuAction.actionData.name} נוספה בהצלחה`);
        break;

      case 'remove_category':
        await removeCategory(menuAction);
        res.send(`הקטגוריה ${menuAction.actionData.name} הוסרה בהצלחה`);
        break;

      case 'update_category':
        await updateCategory(menuAction);
        res.send(`הקטגוריה ${menuAction.actionData.name} עודכנה בהצלחה`);
        break;

      case 'add_dish':
        await addDish(menuAction);
        res.send(`המנה ${menuAction.actionData.name} נוספה בהצלחה`);
        break;

      case 'update_dish':
        await updateDish(menuAction);
        res.send(`המנה ${menuAction.actionData.name} עודכנה בהצלחה`);
        break;

      case 'remove_dish':
        await removeDish(menuAction);
        res.send(`המנה ${menuAction.actionData.name} הוסרה בהצלחה`);
        break;

      case 'assign_dish':
        await assignDish(menuAction);
        res.send(`הפעולה ${menuAction.actionData.name} עודכנה בהצלחה`);
        break;

      case 'unassign_dish':
        await unassignDish(menuAction, userId);
        res.send(`הפעולה ${menuAction.actionData.name} עודכנה בהצלחה`);
        break;

      case 'move_item':
        moveItem(menuAction);
        res.send(`המנה ${menuAction.actionData.name} עודכנה בהצלחה`);
        break;

      default:
        res.status(400).send("סוג פעולה לא מוכר");
    }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    res.status(500).send(errorMessage);
  }
}

