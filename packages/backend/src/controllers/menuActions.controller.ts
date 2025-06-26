import { Request, Response } from 'express';
import {
  getAllMenuActions,
  getMenuActionById,
} from '../services/menuActions.service';
import { getAllUsers } from '../services/users.service';
import {
  AssignedMenuItem,
  MenuAction,
  MenuActionResponse,
  MenuActionsResponse,
  MenuItem,
  User,
} from '@eventix/shared/src';

export const menuActionsController = {
  getAllMenuActions: async (req: Request, res: Response) => {
    try {
      const menuAction = await getAllMenuActions();
      const response: MenuActionsResponse = { success: true, data: menuAction };
      res.json(response);
    } catch (error: any) {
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
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getMenuActionsByEventId: async (req: Request, res: Response) => {
    const { eventId } = req.params;

    try {
      const menuActions = await getAllMenuActions();
      const users = await getAllUsers();

      let assignedMenuItems: AssignedMenuItem[] = [];

      if (!menuActions || menuActions.length === 0) {
        return res.status(200).json({ success: true, assignedMenuItems: [] });
      }

      const dishArr = menuActions.filter(
        action => action.eventId === eventId && action.actionData.isCategory === false
      );
      const categoryArr = menuActions.filter(
        action => action.eventId === eventId && action.actionData.isCategory === true
      );

      if (categoryArr.length === 0) {
        return res.status(200).json({ success: true, assignedMenuItems: [] });
      }

      const categoryMap = new Map<string, MenuAction>();
      const sortedCategory = [...categoryArr].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );

      for (const action of sortedCategory) {
        const itemId = action.actionData.itemId?.trim();
        if (!itemId) continue;

        switch (action.actionType) {
          case 'add_category':
            categoryMap.set(itemId, action);
            break;
          case 'remove_category':
            categoryMap.delete(itemId);
            break;
        }
      }

      const newArrCategory = [...categoryMap.values()];

      const dishMap = new Map<string, MenuAction>();
      const sortedDish = [...dishArr].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );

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
        }
      }

      const existingCategoryItemIds = new Set(
        newArrCategory.map(c => c.actionData.itemId).filter(id => !!id)
      );

      const newArrDish = Array.from(dishMap.values()).filter(dish => {
        const categoryId = dish.actionData.categoryId;
        return !categoryId || existingCategoryItemIds.has(categoryId);
      });

      const dishAndCategory: MenuAction[] = [...newArrDish, ...newArrCategory];

      const createdAtMap = new Map<string, Date>();
      for (const action of menuActions) {
        if (
          (action.actionType === 'add_dish' || action.actionType === 'add_category') &&
          action.id
        ) {
          if (!createdAtMap.has(action.id)) {
            createdAtMap.set(action.id, action.timestamp);
          }
        }
      }

      assignedMenuItems = dishAndCategory.map((action) => {
        const data = action.actionData;
        const createdAt = createdAtMap.get(data.itemId!) ?? action.timestamp;
        const updatedAt = action.timestamp;

        const item: MenuItem = {
          id: data.itemId!.trim(),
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

        const assignedUser = item.isCategory
          ? null
          : users.find((u) => u.id === item.assignedTo) ?? null;

        return {
          assignedUser: assignedUser ?? undefined,
          item,
        };
      });

      res.status(200).json({
        success: true,
        assignedMenuItems,
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};
