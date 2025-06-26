import { MenuAction, MenuActionData } from '@eventix/shared';
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { uuidv7 } from 'uuidv7';

const tableName = 'menuaction';

const { toCamel, toSnake } = columnMappings.menuActions;
const { toCamel: toCamelData, toSnake: toSnakeData } = columnMappings.menuActionsData;


export async function getAllMenuActions(): Promise<MenuAction[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('timestamp', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => {
    const base = mapKeys(
      {
        id: row.id,
        eventid: row.eventid,
        userid: row.userid,
        actiontype: row.actiontype,
        timestamp: row.timestamp,
      },
      toCamel
    );

    const actionData = mapKeys(
      {
        itemid: row.itemid,
        name: row.name,
        notes: row.notes,
        tags: row.tags,
        assignedto: row.assignedto,
        categoryid: row.categoryid,
        position: row.position,
        newposition: row.newposition,
        iscategory: row.iscategory,
      },
      toCamelData
    );

    return {
      ...base,
      actionData,
    };
  });

}


export async function getMenuActionById(id: string): Promise<MenuAction | null> {
  const { data, error } = await supabase
    .from('menuaction')
    .select('*')
    .eq('id', id)
    .single(); // מחזיר אובייקט יחיד במקום מערך

  if (error) {
    if (error.code === 'PGRST116') return null; // לא נמצא
    throw new Error(error.message);
  }

  if (!data) return null;

  const base = mapKeys(
    {
      id: data.id,
      eventid: data.eventid,
      userid: data.userid,
      actiontype: data.actiontype,
      timestamp: data.timestamp,
    },
    toCamel
  );

  const actionData = mapKeys(
    {
      itemid: data.itemid,
      name: data.name,
      notes: data.notes,
      tags: data.tags,
      assignedto: data.assignedto,
      categoryid: data.categoryid,
      position: data.position,
      newposition: data.newposition,
      iscategory: data.iscategory,
    },
    toCamelData
  );

  return {
    ...base,
    actionData,
  };
}

// פונקציה ליצירת מזהה ייחודי עבור פעולת תפריט חדשה
async function generateUniqueId(): Promise<string> {
  let id: string;
  let exists = true;

  while (exists) {
    id = uuidv7(); 
    const { data, error } = await supabase
      .from('menuaction')
      .select('id')
      .eq('id', id)
      .maybeSingle(); 

    if (error) throw new Error('Failed to check ID uniqueness');
    exists = !!data;
  }

  return id!;
}


export async function createMenuAction(menuAction: Omit<MenuAction, 'id'>): Promise<MenuAction> {
  const id = await generateUniqueId();

  const flatMenuAction = {
    id,
    eventId: menuAction.eventId,
    userId: menuAction.userId,
    actionType: menuAction.actionType,
    timestamp: menuAction.timestamp,
    ...menuAction.actionData,
  };

  const snakeCaseMenuAction = mapKeys(flatMenuAction, {
    ...columnMappings.menuActions.toSnake,
    ...columnMappings.menuActionsData.toSnake,
  });

  const { data, error } = await supabase
    .from('menuaction')
    .insert([snakeCaseMenuAction])
    .select()
    .single();

  if (error) throw new Error(error.message);
  if (!data) throw new Error('Failed to create menu action');

  const base = mapKeys<MenuAction>(data, columnMappings.menuActions.toCamel);
  const actionData = mapKeys<MenuActionData>(data, columnMappings.menuActionsData.toCamel);

  return {
    ...base,
    id,
    timestamp: data.timestamp,
    actionData: {
      ...actionData,
      name: data.name,
      notes: data.notes,
      tags: data.tags,
      position: data.position,
    },
  };
}




// export async function createMenuAction(menuAction: Omit<MenuAction, 'id'>): Promise<MenuAction> {
//   const snakeCaseMenuAction = mapKeys(menuAction, toSnake);
//   const { data, error } = await supabase
//     .from(tableName)
//     .insert([snakeCaseMenuAction])
//     .select()
//     .single();

//   if (error) {
//     throw new Error(error.message);
//   }

//   if (!data) throw new Error('Failed to create menu action');

//   return mapKeys<MenuAction>(data, toCamel);
// }

