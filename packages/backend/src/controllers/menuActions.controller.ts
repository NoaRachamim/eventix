import { Request, Response } from 'express';
import { getAllMenuActions, getMenuActionById } from '../services/menuActions.service';
import { MenuAction, MenuActionsResponse, MenuActionResponse, MenuItem, AssignedMenuItem } from '@eventix/shared/src';

import { get } from 'http';
import { getAllUsers } from '../services/users.service';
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
    try{
      let menuActions=await getAllMenuActions()// Fetch menu actions
      let users = await getAllUsers(); // Fetch users
      const assignedMenuItems:AssignedMenuItem[]=[];//result array
      // filter by id and dish
      const dishArr = menuActions.filter(
      action => action.eventId === eventId && action.actionData.isCategory === false
    );
      // filter by id and category
      const categoryArr = menuActions.filter(
      action => action.eventId === eventId && action.actionData.isCategory === true
    );
    // :white_check_mark: בדיקה אם יש קטגוריות
    const hasCategories = categoryArr.some(action => action.actionType === 'add_category');
    if (!hasCategories) {
      return res.status(200).json({ success: true, assignedMenuItems: [] });
    }
    // sort by add -> update -> remove
    const sortedDish = dishArr.sort((a, b) => {
      const getPriority = (type: string): number => {
        if (type === 'add_dish') return 0;
        if (type === 'update_dish') return 1;
        if (type === 'remove_dish') return 2;
        return 3;
      };
      return getPriority(a.actionType) - getPriority(b.actionType);
    });
       // sort by add -> update -> remove
    const sortedCategory = categoryArr.sort((a, b) => {
      const getPriority = (type: string): number => {
        if (type === 'add_category') return 0;
        if (type === 'update_category') return 1;
        if (type === 'remove_category') return 2;
        return 3;
      };
      return getPriority(a.actionType) - getPriority(b.actionType);
    });
     // create new array with add_dish, update_dish, remove_dish
    const newArrDish: MenuAction[] = [];
    let i_d = 0;
    // create new array with add_category, update_category, remove_category
    const newArrCategory: MenuAction[] = [];
    let i_c = 0;
    //add with add_dish
    while (i_d < sortedDish.length && sortedDish[i_d].actionType === 'add_dish') {
      newArrDish.push({ ...sortedDish[i_d] });
      i_d++;
    }
    //add with add_category
    while (i_c < sortedCategory.length && sortedCategory[i_c].actionType === 'add_category') {
      newArrCategory.push({ ...sortedCategory[i_c] });
      i_c++;
    }
    // update with update_dish
    while (i_d < sortedDish.length && sortedDish[i_d].actionType === 'update_dish') {
      const current = sortedDish[i_d];
      const index = newArrDish.findIndex(action =>
        action.actionData.itemId === current.actionData.itemId
      );
      if (index !== -1) {
        newArrDish[index] = { ...current };
      }
      i_d++;
    }
     // remove with remove_dish
    while (i_d < sortedDish.length && sortedDish[i_d].actionType === 'remove_dish') {
      const current = sortedDish[i_d];
      const index = newArrDish.findIndex(action =>
      action.actionData.itemId === current.actionData.itemId
    );
      if (index !== -1) {
        newArrDish.splice(index, 1);
      }
      i_d++;
    }
    // remove with remove_category
    while (i_c < sortedCategory.length && sortedCategory[i_c].actionType === 'remove_category') {
      const current = sortedCategory[i_c];
      const index = newArrCategory.findIndex(action =>
      action.actionData.itemId === current.actionData.itemId
    );
      if (index !== -1) {
        newArrCategory.splice(index, 1);
      }
      i_c++;
    }
    //// For deleting the dishes whose category has been deleted
    const existingCategoryIds = new Set<string>();
    for (const action of sortedCategory) {
      const id = action.actionData.itemId;
      if (!id) continue;
      if (action.actionType === 'add_category') {
        existingCategoryIds.add(id);
      } else if (action.actionType === 'remove_category') {
        existingCategoryIds.delete(id);
      }
    }
    // :x:Deleting dishes that belong to categories that no longer exist
    for (let i = newArrDish.length - 1; i >= 0; i--) {
      const dish = newArrDish[i];
      const categoryId = dish.actionData.categoryId;
      if (categoryId && !existingCategoryIds.has(categoryId)) {
        newArrDish.splice(i, 1);
      }
    }
    const dishAndCategory: MenuAction[] = [...newArrDish, ...newArrCategory];
     // For saving the initial time of item creation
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
    // Placement of the items in the menu
    assignedMenuItems:dishAndCategory.map((action) => {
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
      //Retrieves for each batch the user responsible for it, if there is none or it is not a batch. Initializes with null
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
  }
}
     catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
  }
};