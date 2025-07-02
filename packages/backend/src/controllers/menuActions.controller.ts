// controllers/menuActions.controller.ts
import { Request, Response } from 'express';
import { getAllMenuActions, getMenuActionById } from '../services/menuActions.service';
import { AssignedMenuItem, MenuAction, MenuActionResponse, MenuActionsResponse, MenuItem, User } from '@eventix/shared/src';
import { get } from 'http';
import { getAllUsers } from '../services/users.service';
import { getAllEvents } from '../services/events.service';
import { canEditOrRemoveDish } from '../services/menuActions.service';
import {
  addCategory, removeCategory, updateCategory,
  addDish, updateDish, removeDish,
  assignDish, unassignDish,moveItem
} from "../services/menuActions.service";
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

export const menuActionsController = {
  getAllMenuActions: async (req: Request, res: Response) => {
    try {
      const menuAction = await getAllMenuActions();
      const response: MenuActionsResponse = { success: true, data: menuAction };
      res.json(response);
    }
    catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as MenuActionsResponse);
    }
  },

  getMenuActionById: async (req: Request, res: Response) => {
    try {
      const menuAction = await getMenuActionById(req.params.id);
      if (!menuAction) {
        return res.status(404).json({ success: false, error: 'menu action not found' });
      }
      const response: MenuActionResponse = { success: true, data: menuAction };
      res.json(response);
    }
    catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getMenuActionsByEventId: async (req: Request, res: Response) => {
    const { eventId } = req.params;
    try {

      const menuActions = await getAllMenuActions();//fetch all menu actions
      const users = await getAllUsers();//fetch all users
      const events = await getAllEvents();//fetch all events

      //chech if this event exist
      const matchedEvent = events.find(event => event.id === eventId);

      if (!matchedEvent) {
        return res.status(404).json({ message: 'האירוע לא נמצא' });
      }

      let assignedMenuItems: AssignedMenuItem[] = [];//result
      const eventName=matchedEvent.title;//event's name

      //If no actions are found at all – returns an empty response without continuing processing.
      if (!menuActions || menuActions.length === 0) {
        return res.status(200).json({ success: true, eventName: eventName, assignedMenuItems: [] });
      }

      //Separates all actions by type:
      const dishArr = menuActions.filter(
        action => action.eventId === eventId && action.actionData.isCategory === false
      );

      const categoryArr = menuActions.filter(
        action => action.eventId === eventId && action.actionData.isCategory === true
      );


      //If there is not even one category – there is no point in continuing (portions depend on the categories).
      if (categoryArr.length === 0) {
        return res.status(200).json({ success: true, eventName: eventName, assignedMenuItems: [] });
      }

      //crate a category array
      const newArrCategory: MenuAction[] = [];

      //Creates a Map where we will store the last valid action for each category by itemId.
      if (categoryArr.length !== 0) {
        const categoryMap = new Map<string, MenuAction>();

        //Sorts all category actions from oldest to newest by timestamp.
        const sortedCategory = [...categoryArr].sort(
          (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );

        //Goes through each action arranged by time.
        for (const action of sortedCategory) {
          const itemId = action.actionData.itemId?.trim();
          if (!itemId) continue;

          switch (action.actionType) {
            //If the action is add_category – adds the category to the Map.
            case 'add_category':
              categoryMap.set(itemId, action);
              break;

            // case 'update_category':
            //   if (categoryMap.has(itemId)) {
            //     categoryMap.set(itemId, action);
            //   }
            //   break;

            //If remove_category – deletes the category from the Map.
            case 'remove_category':
              categoryMap.delete(itemId);
              break;

            case 'move_item':
              if (categoryMap.has(itemId)) {
                categoryMap.set(itemId, action);
              }
              break;
          }
        }
        //After we're done moving – convert the map into an array of valid categories.
        newArrCategory.push(...categoryMap.values());

        //create a dish array
        const newArrDish: MenuAction[] = [];

        //Keep the last action valid for each dose
        if (dishArr.length !== 0) {
          const dishMap = new Map<string, MenuAction>();

          //Sorts all batch operations by time.
          const sortedDish = [...dishArr].sort((a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );

          //Goes through every action in order.
          for (const action of sortedDish) {
            const itemId = action.actionData.itemId?.trim();
            if (!itemId) continue;
            switch (action.actionType) {
              case 'add_dish':
                dishMap.set(itemId, action);
                break;
              case 'update_dish':
                if (dishMap.has(itemId)) {
                  dishMap.set(itemId, action);
                }
                break;
              case 'remove_dish':
                dishMap.delete(itemId);
                break;

              case 'move_item':
              case 'assign_dish':
              case 'unassign_dish':
                if (dishMap.has(itemId)) {
                  dishMap.set(itemId, action);
                }
                break;
            }
          }

          //Saves the list of valid categories
          const existingCategoryItemIds = new Set(
            newArrCategory.map(c => c.actionData.itemId).filter(id => !!id)
          );

          //Adds only the dishes whose category exists.
          newArrDish.push(
            ...Array.from(dishMap.values()).filter(dish => {
              const categoryId = dish.actionData.categoryId;
              return categoryId && existingCategoryItemIds.has(categoryId);
            })
          );

          //Combination of dishes + categories:
          const dishAndCategory: MenuAction[] = [...newArrDish, ...newArrCategory];

          //Saves creation dates by action.id.
          const createdAtMap = new Map<string, Date>();

          for (const action of menuActions) {
            if (
              (action.actionType === 'add_dish' || action.actionType === 'add_category') &&
              action.actionData.itemId
            ) {
              if (!createdAtMap.has(action.actionData.itemId)) {
                createdAtMap.set(action.actionData.itemId, action.timestamp);
              }
            }
          }

          //Each action is converted to an AssignedMenuItem, including information about the item and the user responsible for it.
          assignedMenuItems = dishAndCategory.map((action) => {
            const data = action.actionData;
            const createdAt = createdAtMap.get(data.itemId!) ?? action.timestamp;
            const updatedAt = action.timestamp;
            const item: MenuItem = {
              id: data.itemId!,
              name: data.name ?? '',
              notes: data.notes ?? '',
              tags: data.tags ?? [],
              assignedTo: data.assignedTo ?? undefined,
              categoryId: data.categoryId ?? undefined,
              position: data.position ?? 0,
              isCategory: data.isCategory ?? false,
              createdAt,
              updatedAt,
            };
            const assignedUser = item.isCategory || users.length === 0
              ? null
              : users.find((u) => u.id === item.assignedTo) ?? null;
            return {
              assignedUser: assignedUser ?? undefined,
              item,
            };
          });
        }
        res.status(200).json({
          success: true,
           eventName: eventName,
          assignedMenuItems,
        });
      }
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  getAccessToEditOrRemove: async (req: Request, res: Response) => {
    try {
      console.log("in the server");
      console.log("PARAMS:", req.params);
      const { eventId ,userId} = req.params;
      if ( !eventId || !userId) {
        return res.status(400).json({ success: false, error: "Missing parameters" });
      }  
      const hasPermission = await canEditOrRemoveDish(eventId, userId);
      res.status(200).json({ success: true, canEdit: hasPermission });
    } catch (error) {
      console.error("שגיאה בשרת:", error);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }  
      
    }
};
