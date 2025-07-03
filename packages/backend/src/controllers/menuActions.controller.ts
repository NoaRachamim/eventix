// controllers/menuActions.controller.ts
import { Request, Response } from 'express';
import { getAllMenuActions, getMenuActionById } from '../services/menuActions.service';
import { AssignedMenuItem, MenuAction, MenuActionResponse, MenuActionsResponse, MenuItem, User } from '@eventix/shared';
import { get } from 'http';
import { getAllUsers } from '../services/users.service';
import {  getAllEvents ,getEventById} from '../services/events.service';
import {
  addCategory, removeCategory, updateCategory,
  addDish, updateDish, removeDish,
  assignDish, unassignDish,moveItem
} from "../services/menuActions.service";


interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email?: string;
  };
}


export const postMenuAction = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { menuAction } = req.body;
    
    // וידוא שהמידע הדרוש אכן קיים
    if (!menuAction) {
      return res.status(400).json({ error: "לא סופקה פעולה" });
    }

    // שימוש בפרטי המשתמש שעבר אימות דרך המידלוואר
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(403).json({ error: "משתמש לא מאומת" });
    }

    // מצרפים את userId לפעולה לצורך הרשאות וכו'
    const enrichedAction = { ...menuAction, userId };

    // ממשיכים עם ההפניה לפונקציה הראשית
    req.body.menuAction = enrichedAction;

    // שליחה להמשך הטיפול בפונקציה המרכזית
    return handleMenuAction(req, res);
  } catch (err) {
    console.error("שגיאה ב־postMenuAction:", err);
    return res.status(500).json({ error: "שגיאת שרת" });
  }
};




export async function handleMenuAction(req: AuthenticatedRequest, res: Response) {
  const { menuAction } = req.body;

  console.log('התקבלה פעולה:', menuAction);

  if (!menuAction) {
    return res.status(400).send("אירוע לא סופק.");
  }
  try {
    let result;
    switch (menuAction.actionType) {
      case 'add_category':
        result=await addCategory(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת הוספת הקטגוריה");
        return res.status(result.status).send(result.body);

      case 'remove_category':
        result=await removeCategory(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת הסרת הקטגוריה");
        return res.status(result.status).send(result.body);

      case 'update_category':
        result=await updateCategory(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת עדכון הקטגוריה");
        return res.status(result.status).send(result.body);

      case 'add_dish':
        result=await addDish(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת הוספת המנה");
        return res.status(result.status).send(result.body);

      case 'update_dish':
        result=await updateDish(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת עדכון המנה");
        return res.status(result.status).send(result.body);

      case 'remove_dish':
        result=await removeDish(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת הסרת המנה");
        return res.status(result.status).send(result.body);

      case 'assign_dish':
        result=await assignDish(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת שיוך ךמנה");
        return res.status(result.status).send(result.body);

      case 'unassign_dish':
        result=await unassignDish(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת הסרת שיוך למנה");
        return res.status(result.status).send(result.body);

      case 'move_item':
        result=await moveItem(menuAction);
        if(!result)
          return res.status(500).send("שגיאה פנימית בעת שינוי מיקום המנה/הקטגוריה");
        return res.status(result.status).send(result.body);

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

  // getMenuActionsByEventId: async (req: Request, res: Response) => {
  //   const { eventId } = req.params;
  //   try {

  //     const menuActions = await getAllMenuActions();//fetch all menu actions
  //     const users = await getAllUsers();//fetch all users
  //     const events = await getAllEvents();//fetch all events

  //     //chech if this event exist
  //     const matchedEvent = events.data.find(event => event.id === eventId);

  //     if (!matchedEvent) {
  //       return res.status(404).json({ message: 'The event was not found' });
  //     }

  //     let assignedMenuItems: AssignedMenuItem[] = [];//result
  //     const eventName=matchedEvent.title;//event's name

  //     //If no actions are found at all – returns an empty response without continuing processing.
  //     if (!menuActions || menuActions.length === 0) {
  //       return res.status(200).json({ success: true, eventName: eventName, assignedMenuItems: [] });
  //     }

  //     //Separates all actions by type:
  //     const dishArr = menuActions.filter(
  //       action => action.eventId === eventId && action.actionData.isCategory === false
  //     );

  //     const categoryArr = menuActions.filter(
  //       action => action.eventId === eventId && action.actionData.isCategory === true
  //     );


  //     //If there is not even one category – there is no point in continuing (portions depend on the categories).
  //     if (categoryArr.length === 0) {
  //       return res.status(200).json({ success: true, eventName: eventName, assignedMenuItems: [] });
  //     }

  //     //crate a category array
  //     const newArrCategory: MenuAction[] = [];

  //     //Creates a Map where we will store the last valid action for each category by itemId.
  //     if (categoryArr.length !== 0) {
  //       const categoryMap = new Map<string, MenuAction>();

  //       //Sorts all category actions from oldest to newest by timestamp.
  //       const sortedCategory = [...categoryArr].sort(
  //         (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  //       );

  //       //Goes through each action arranged by time.
  //       for (const action of sortedCategory) {
  //         const itemId = action.actionData.itemId?.trim();
  //         if (!itemId) continue;

  //         switch (action.actionType) {
  //           //If the action is add_category – adds the category to the Map.
  //           case 'add_category':
  //             categoryMap.set(itemId, action);
  //             break;

  //           // case 'update_category':
  //           //   if (categoryMap.has(itemId)) {
  //           //     categoryMap.set(itemId, action);
  //           //   }
  //           //   break;

  //           //If remove_category – deletes the category from the Map.
  //           case 'remove_category':
  //             categoryMap.delete(itemId);
  //             break;

  //           case 'move_item':
  //             if (categoryMap.has(itemId)) {
  //               categoryMap.set(itemId, action);
  //             }
  //             break;
  //         }
  //       }
  //       //After we're done moving – convert the map into an array of valid categories.
  //       newArrCategory.push(...categoryMap.values());

  //       //create a dish array
  //       const newArrDish: MenuAction[] = [];

  //       //Keep the last action valid for each dose
  //       if (dishArr.length !== 0) {
  //         const dishMap = new Map<string, MenuAction>();

  //         //Sorts all batch operations by time.
  //         const sortedDish = [...dishArr].sort((a, b) =>
  //           new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  //         );

  //         //Goes through every action in order.
  //         for (const action of sortedDish) {
  //           const itemId = action.actionData.itemId?.trim();
  //           if (!itemId) continue;
  //           switch (action.actionType) {
  //             case 'add_dish':
  //               dishMap.set(itemId, action);
  //               break;
  //             case 'update_dish':
  //               if (dishMap.has(itemId)) {
  //                 dishMap.set(itemId, action);
  //               }
  //               break;
  //             case 'remove_dish':
  //               dishMap.delete(itemId);
  //               break;

  //             case 'move_item':
  //             case 'assign_dish':
  //             case 'unassign_dish':
  //               if (dishMap.has(itemId)) {
  //                 dishMap.set(itemId, action);
  //               }
  //               break;
  //           }
  //         }

  //         //Saves the list of valid categories
  //         const existingCategoryItemIds = new Set(
  //           newArrCategory.map(c => c.actionData.itemId).filter(id => !!id)
  //         );

  //         //Adds only the dishes whose category exists.
  //         newArrDish.push(
  //           ...Array.from(dishMap.values()).filter(dish => {
  //             const categoryId = dish.actionData.categoryId;
  //             return categoryId && existingCategoryItemIds.has(categoryId);
  //           })
  //         );

  //         //Combination of dishes + categories:
  //         const dishAndCategory: MenuAction[] = [...newArrDish, ...newArrCategory];

  //         //Saves creation dates by action.id.
  //         const createdAtMap = new Map<string, Date>();

  //         for (const action of menuActions) {
  //           if (
  //             (action.actionType === 'add_dish' || action.actionType === 'add_category') &&
  //             action.actionData.itemId
  //           ) {
  //             if (!createdAtMap.has(action.actionData.itemId)) {
  //               createdAtMap.set(action.actionData.itemId, action.timestamp);
  //             }
  //           }
  //         }

  //         //Each action is converted to an AssignedMenuItem, including information about the item and the user responsible for it.
  //         assignedMenuItems = dishAndCategory.map((action) => {
  //           const data = action.actionData;
  //           const createdAt = createdAtMap.get(data.itemId!) ?? action.timestamp;
  //           const updatedAt = action.timestamp;
  //           const item: MenuItem = {
  //             id: data.itemId!,
  //             name: data.name ?? '',
  //             notes: data.notes ?? '',
  //             tags: data.tags ?? [],
  //             assignedTo: data.assignedTo ?? undefined,
  //             categoryId: data.categoryId ?? undefined,
  //             position: data.position ?? 0,
  //             isCategory: data.isCategory ?? false,
  //             createdAt,
  //             updatedAt,
  //           };
  //           const assignedUser = item.isCategory || users.length === 0
  //             ? null
  //             : users.find((u) => u.id === item.assignedTo) ?? null;
  //           return {
  //             assignedUser: assignedUser ?? undefined,
  //             item,
  //           };
  //         });
  //       }
  //       res.status(200).json({
  //         success: true,
  //          eventName: eventName,
  //         assignedMenuItems,
  //       });
  //     }
  //   } catch (error: any) {
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // }
  getMenuActionsByEventId: async (req: Request, res: Response) => {
    const { eventId } = req.params;
    try {
      const menuActions = await getAllMenuActions();//fetch all menu actions
      const users = await getAllUsers();//fetch all users
      const event = await getEventById(eventId);//fetch event by id
      if (!event) {
        return res.status(404).json({ message: 'The event was not found' });
      }
      let assignedMenuItems: AssignedMenuItem[] = [];//result
      const eventName=event.title;//event's name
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
            case 'update_category':
              if (categoryMap.has(itemId)) {
                categoryMap.set(itemId, action);
              }
              break;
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
  }
};
