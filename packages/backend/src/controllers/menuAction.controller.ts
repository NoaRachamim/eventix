// controllers/menuActions.controller.ts

import { Request, Response } from 'express';
import {
  addCategory, removeCategory, updateCategory,
  addDish, updateDish, removeDish,
  assignDish, unassignDish,moveItem
} from "../services/menuAction.service";
import { MenuAction } from "@eventix/shared";

export async function handleMenuAction(req: Request, res: Response) {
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
