import { MenuAction, MenuActionData, User } from "@eventix/shared";
import { supabase } from './database.service';
import { getEventById } from "./events.service";
import { createSupabaseClientWithToken } from './database.service';
import { columnMappings, mapKeys } from './column.mapper';
import { broadcastMessage } from './socket.service'; // ✅ שידור WebSocket

export const addMenuAction = async (menuAction: any, accessToken: string) => {
  const supabase = createSupabaseClientWithToken(accessToken);
  const { data, error } = await supabase
    .from('menuaction')
    .insert(menuAction)
    .select();
  return { data, error };
};

//הוספת קטגוריה
//רק מנהל
export async function addCategory(cat: MenuAction, user: User) {
  try {
    const eventId = cat.eventId;
    //שליפת הארוע מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (cat.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `אינך רשאי לבצע פעולה זו` } };
    //הוספה לטבלת menuAction
    const toInsert = flattenMenuAction3ForCategory(cat);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]).select();
    if (error) return { status: 404, body: { success: false, error: `שגיאה בהוספת הקטגוריה: ${error.message}` } };
    console.log("הקטגוריה נוספה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'category',
      action: 'add',
      payload: {
        itemId: cat.actionData.itemId,
        name: cat.actionData.name
      }
    });
    // return { status: 200, body: { success: true, data: "הקטגוריה נוספה בהצלחה" } };
    console.log("-----------------------------micallllllllllllllllll------------------------------------")
    console.log(data)
        return {
      status: 200,
      body: {
        success: true,
        data: data[0], // זה כולל את ה־itemId שנוצר
      }
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//עדכון קטגוריה
//רק למנהל
export async function updateCategory(cat: MenuAction, user: User) {
  try {
    const eventId = cat.eventId;
    //שליפת הארוע מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (cat.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `אינך רשאי לבצע פעולה זו` } };
    //הוספה לטבלת menuAction
    const toInsert = flattenMenuAction(cat);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה בהשלמת פעולה: ${error.message}` } };
    console.log("הקטגוריה עודכנה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'category',
      action: 'update',
      payload: {
        itemId: cat.actionData.itemId,
        name: cat.actionData.name
      }
    });
    return { status: 200, body: { success: true, data: "הקטגוריה עודכנה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//מחיקת קטגוריה
//רק למנהל
export async function removeCategory(cat: MenuAction, user: User) {
  try {
    const eventId = cat.eventId;
    //שליפת הארוע מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאת גישה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (cat.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `אינך רשאי לבצע פעולה זו` } };
    //הכנסה לטבלת menuAction
    const toInsert = flattenMenuAction(cat);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה בהשלמת פעולה: ${error.message}` } };
    console.log("הקטגוריה הוסרה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'category',
      action: 'delete',
      payload: {
        itemId: cat.actionData.itemId
      }
    });
    return { status: 200, body: { success: true, data: "הקטגוריה הוסרה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//הוספת מנה
//לכל המשתמשים
export async function addDish(dish: MenuAction, user: User) {
  console.log("מנסה להוסיף את הפעולה ל־Supabase:", dish);
  //הוספה לטבלת menuAction
  const toInsert = flattenMenuAction2ForDish(dish);
  const { data, error } = await supabase.from("menuaction").insert([toInsert]).select();
  if (error) {
    console.error(" שגיאה בהוספת המנה:", error);
    return { status: 404, body: { success: false, error: `שגיאה בהוספת מנה ${error.message}` } };
  } else {
    console.log(" המנה נוספה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    // broadcastMessage({
    //   type: 'dish',
    //   action: 'add',
    //   payload: {
    //     itemId: data[0]?.itemid ?? '', // ← אם מתקבל מזהה אמיתי
    //     name: dish.actionData.name,
    //     notes: dish.actionData.notes ?? '',
    //     tags: dish.actionData.tags ?? [],
    //     assignedUser: {
    //       id: user.id,
    //       name: user.name
    //     },
    //     categoryId: dish.actionData.categoryId,
    //     position: dish.actionData.position,
    //     isCategory: dish.actionData.isCategory ?? false,
    //     createdAt: dish.timestamp,
    //     updatedAt: dish.timestamp
    //   }
    // });
    broadcastMessage({
      type: 'dish',
      action: 'add',
      payload: {
        itemId: dish.actionData.itemId,
        name: dish.actionData.name,
        categoryId: dish.actionData.categoryId,
        notes: dish.actionData.notes,
        tags: dish.actionData.tags,
        position: dish.actionData.position,
        assignedUser: {
          id: dish.userId,
          name: dish.userId
        }
      }

    });

    // return { status: 200, body: { success: true, data: data }, newItem: data[0]};
    return {
      status: 200,
      body: {
        success: true,
        data: data[0], // זה כולל את ה־itemId שנוצר
      }
    };

  }
}

//עדכון מנה
//רק למנהל
export async function updateDish(dish: MenuAction, user: User) {
  try {
    const eventId = dish.eventId;
    console.log('item', dish.actionData.itemId);
    //שליפת המנה מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (dish.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `אינך רשאי לבצע פעולה זו` } };
    //הכנסה לטבלת menuAction
    const toInsert = flattenMenuAction(dish);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה בהשלמת פעולה: ${error.message}` } };
    console.log("המנה עודכנה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'dish',
      action: 'update',
      payload: {
        itemId: dish.actionData.itemId,
        name: dish.actionData.name,
        notes: dish.actionData.notes,
        tags: dish.actionData.tags,
        position: dish.actionData.position
      }
    });
    return { status: 200, body: { success: true, data: "המנה עודכנה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//הסרת מנה
//רק למנהל
export async function removeDish(dish: MenuAction, user: User) {
  try {
    const eventId = dish.eventId;
    //שליפת המנה מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאת גישה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (dish.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `איך רשאי לבצע פעולה זו` } };
    //הוספה לטבלת menuAction
    const toInsert = flattenMenuAction(dish);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה בהשלמת פעולה: ${error.message}` } };
    console.log("הפעולה הושלימה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'dish',
      action: 'delete',
      payload: {
        itemId: dish.actionData.itemId
      }
    });
    return { status: 200, body: { success: true, data: "המנה הוסרה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//בחירת מנה זמינה
//כל המשתמשים בתנאי שהיא זמינה
export async function assignDish(dish: MenuAction, user: User) {
  try {
    const dishId = dish.actionData.itemId;
    //שליפת המנה מהטבלה
    if (!dishId) return { status: 404, body: { success: false, error: `לא סופק מזהה מנה` } };
    const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('itemid', dishId);
    if (dishError) return { status: 404, body: { success: false, error: `שגיאה בשליפת המנה: ${dishError.message}` } };
    if (!dishes || dishes.length === 0) return { status: 404, body: { success: false, error: `המנה לא נמצאה` } };
    const lastDish = dishes[0];
    //בדיקה שהמנה באמת זמינה
    if (lastDish.assignedTo !== undefined)
      return { status: 404, body: { success: false, error: `מנה זו כבר משוייכת לאדם אחר` } };
    //שיוך המנה והוספה לטבלת MenuAction
    dish.actionData.assignedTo = dish.userId;
    const toInsert = flattenMenuAction(dish);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה במימוש פעולה: ${error.message}` } };
    console.log("הפעולה הושלמה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'dish',
      action: 'assign',
      payload: {
        itemId: dish.actionData.itemId,
        assignedUser: {
          id: dish.userId,
          name: dish.userId
        }
      }
    });
    return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//הסרת הבאת מנה
//מי שלקח את המנה על עצמו
export async function unassignDish(dish: MenuAction, user: User) {
  try {
    const dishId = dish.actionData.itemId;
    //Aליפת המנה מהטבלה
    const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('itemid', dishId);
    if (dishError) return { status: 404, body: { success: false, error: `שגיאה בשליפת המנה: ${dishError.message}` } };
    if (!dishes || dishes.length === 0) return { status: 404, body: { success: false, error: `המנה לא נמצאה` } };
    const lastDish = dishes[0];
    //בדיקה שהמנה באמת משוייכת לאותו משתמש
    if (lastDish.assignedTo !== undefined)
      return { status: 404, body: { success: false, error: `מנה זו כבר משוייכת לאדם אחר` } };
    //הסרת הבאת המנה מהטבלה
    const toInsert = flattenMenuAction(dish);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה במימוש פעולה: ${error.message}` } };
    console.log("הפעולה הושלמה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: 'dish',
      action: 'unassign',
      payload: {
        itemId: dish.actionData.itemId
      }
    });
    return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//הזזת סדר כרונולוגי של מנה או קטגוריה
//רק המנהל
export async function moveItem(act: MenuAction, user: User) {
  try {
    const eventId = act.eventId;
    //שליפת הארוע מהטבלה
    const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
    if (eventError) return { status: 404, body: { success: false, error: `שגיאה בשליפת האירוע: ${eventError.message}` } };
    if (!events || events.length === 0) return { status: 404, body: { success: false, error: `אירוע לא נמצא` } };
    const event = events[0];
    //בדיקת הרשאת גישה לפי מי שיצר את הארוע או לפי מנהל כללי
    if (act.userId !== event.created_by || user?.role == 'administrator')
      return { status: 404, body: { success: false, error: `אינך רשאי לבצע פעולה זו` } };
    //הכנסה לטבלת menuAction
    const toInsert = flattenMenuAction(act);
    const { data, error } = await supabase.from("menuaction").insert([toInsert]);
    if (error) return { status: 404, body: { success: false, error: `שגיאה במימוש פעולה: ${error.message}` } };
    console.log("הפעולה הושלמה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: act.actionData.isCategory ? 'category' : 'dish',
      action: 'move', // ✅ שינוי מ־moveItem ל־move – תאימות עם ה־Client
      payload: {
        itemId: act.actionData.itemId,
        categoryId: act.actionData.categoryId,
        position: act.actionData.position,
        newPosition: act.actionData.newPosition
      }
    });
    return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "שגיאה לא מזוהה";
    console.error(errorMessage);
    return { status: 500, body: { success: false, error: errorMessage } };
  }
}

//ביטול הפעולה האחרונה
//כל המשתמשים
export async function undoAction(act: MenuAction, user: User) {
  const toInsert = act.actionData.isCategory
    ? flattenMenuAction3ForCategory(act)
    : flattenMenuAction2ForDish(act);
  const { data, error } = await supabase.from("menuaction").insert([toInsert]);
  if (error) {
    console.error(" שגיאה בביטול הפעולה:", error);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: act.actionData.isCategory ? "category" : "dish",
      action: "undo",
      payload: {
        itemId: act.actionData.itemId,
        name: act.actionData.name
      }
    });
    return { status: 404, body: { success: false, error: `שגיאה בביטול הפעולה ${error.message}` } };
  } else {
    console.log(" הפעולה בוטלה בהצלחה:", data);
    //שליחת הודעה ל webSocket
    broadcastMessage({
      type: act.actionData.isCategory ? "category" : "dish",
      action: "undo",
      payload: {
        itemId: act.actionData.itemId,
        previousState: {
          notes: act.actionData.notes,
          tags: act.actionData.tags,
          categoryId: act.actionData.categoryId,
          position: act.actionData.position
        }
      }
    });
    return { status: 200, body: { success: true, data } };
  }
}

//פונקציה להחזרת אוביקט שטוח מסוג menuAction
export function flattenMenuAction(action: MenuAction) {
  const data: MenuActionData = action.actionData;
  return {
    eventid: action.eventId,
    userid: action.userId,
    actiontype: action.actionType,
    timestamp: action.timestamp,
    itemid: action.actionType == 'add_category' || action.actionType == 'add_dish' ? null : data.itemId,
    name: data.name,
    notes: data.notes,
    tags: data.tags,
    assignedto: data.assignedTo,
    categoryid: action.actionType == 'add_category' ? null : data.categoryId,
    position: data.position,
    newposition: data.newPosition,
    iscategory: data.isCategory
  };
}

//פונקציה להחזרת אובייקט שטוח למנה מסוג menuAction
export function flattenMenuAction2ForDish(action: MenuAction) {
  const data: MenuActionData = action.actionData;
  return {
    eventid: action.eventId,
    userid: action.userId,
    actiontype: action.actionType,
    timestamp: action.timestamp,
    name: data.name,
    notes: data.notes,
    tags: data.tags,
    assignedto: data.assignedTo,
    categoryid: data.categoryId,
    position: data.position,
    newposition: data.newPosition,
    iscategory: data.isCategory
  };
}

//פונקציה להחזרת אובייקט שטוח לקטגוריה מסג menuAction
export function flattenMenuAction3ForCategory(action: MenuAction) {
  const data: MenuActionData = action.actionData;
  return {
    eventid: action.eventId,
    userid: action.userId,
    actiontype: action.actionType,
    timestamp: action.timestamp,
    name: data.name,
    notes: data.notes,
    tags: data.tags,
    assignedto: data.assignedTo,
    position: data.position,
    newposition: data.newPosition,
    iscategory: data.isCategory
  };
}
// import { MenuAction, MenuActionData, User } from "@eventix/shared";
// import { supabase } from './database.service';
// import { getEventById } from "./events.service";
// import { createSupabaseClientWithToken } from './database.service';
// import { columnMappings, mapKeys } from './column.mapper';
// import { broadcastMessage } from './socket.service';

// export const addMenuAction = async (menuAction: any, accessToken: string) => {
//   const supabase = createSupabaseClientWithToken(accessToken);

//   const { data, error } = await supabase
//     .from('menuaction')
//     .insert(menuAction)
//     .select();

//   return { data, error };
// };


// //הוספת קטגוריה
// //רק מנהל
// export async function addCategory(cat: MenuAction, user: User) {
//   try {
//     const eventId = cat.eventId;
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     // בדיקת הרשאה לפי מי שיצר את הארוע או מנהל כללי
//     if (cat.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`אינך רשאי לבצע פעולה זו`) } };
//     }
//     // הוספת קטגוריה לטבלה menuaction
//     const toInsert = flattenMenuAction3ForCategory(cat);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה בהוספת הקטגוריה: ${error.message}`) } };
//     }
//     console.log("הקטגוריה נוספה בהצלחה:", data);
//     broadcastMessage({
//       type: 'category',
//       action: 'add',
//       payload: {
//         itemId: cat.actionData.itemId,
//         name: cat.actionData.name
//       }
//     });
//     return { status: 200, body: { success: true, data: "הקטגוריה נוספה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //עדכון קטגוריה
// //רק מנהל
// export async function updateCategory(cat: MenuAction, user: User) {
//   try {
//     const eventId = cat.eventId;
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     //  בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
//     if (cat.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`אינך רשאי לבצע פעולה זו`) } };
//     }
//     // הוספת שורה לעדכון קטגוריה בטבלת menuAction
//     const toInsert = flattenMenuAction(cat);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה בהשלמת פעולה: ${error.message}`) } };
//     }
//     console.log("הקטגוריה עודכנה בהצלחה:", data);
//     broadcastMessage({
//       type: 'category',
//       action: 'update',
//       payload: {
//         itemId: cat.actionData.itemId,
//         name: cat.actionData.name
//       }
//     });
//     return { status: 200, body: { success: true, data: "הקטגוריה עודכנה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //מחיקת קטגוריה
// //רק מנהל
// export async function removeCategory(cat: MenuAction, user: User) {
//   try {
//     const eventId = cat.eventId;
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     // בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
//     if (cat.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`אינך רשאי לבצע פעולה זו`) } };
//     }
//     // הוספת שורה להסרת קטגוריה מטבלת menuAction
//     const toInsert = flattenMenuAction(cat);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה בהשלמת פעולה: ${error.message}`) } };
//     }
//     console.log("הקטגוריה הוסרה בהצלחה:", data);
//     broadcastMessage({
//       type: 'category',
//       action: 'delete',
//       payload: {
//         itemId: cat.actionData.itemId
//       }
//     });
//     return { status: 200, body: { success: true, data: "הקטגוריה הוסרה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //הוספת מנה
// //כל המשתמשים
// export async function addDish(dish: MenuAction, user: User) {
//   //אין צורך ביותר מדי בדיקה כי כולם יכולים להוסיף מנה
//   console.log("מנסה להוסיף את הפעולה ל־Supabase:", dish);
//   const toInsert = flattenMenuAction2ForDish(dish);
//   const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//   if (error) {
//     console.error(" שגיאה בהוספת המנה:", error);
//     broadcastMessage({
//       type: 'dish',
//       action: 'add',
//       payload: {
//         itemId: dish.actionData.itemId,
//         name: dish.actionData.name
//       }
//     });
//     return { status: 404, body: { success: false, error: (`שגיאה בהוספת מנה ${error.message}`) } };
//   } else {
//     console.log(" המנה נוספה בהצלחה:", data);
//     return { status: 200, body: { success: true, data: data } };
//   }
// }

// //עדכון מנה
// //רק מנהל
// export async function updateDish(dish: MenuAction, user: User) {
//   try {
//     const eventId = dish.eventId;
//     console.log('item', dish.actionData.itemId);
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     //בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
//     if (dish.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`אינך רשאי לבצע פעולה זו`) } };
//     }
//     // הוספת שורה לעדכון מנה בטבלת menuAction
//     const toInsert = flattenMenuAction(dish);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה בהשלמת פעולה: ${error.message}`) } };
//     }
//     console.log("המנה עודכנה בהצלחה:", data);
//     broadcastMessage({
//       type: 'dish',
//       action: 'update',
//       payload: {
//         itemId: dish.actionData.itemId,
//         name: dish.actionData.name,
//         notes: dish.actionData.notes,
//         tags: dish.actionData.tags,
//         position: dish.actionData.position
//       }
//     });
//     return { status: 200, body: { success: true, data: "המנה עודכנה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //הסרת מנה
// //רק מנהל
// export async function removeDish(dish: MenuAction, user: User) {
//   try {
//     const eventId = dish.eventId;
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     // בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
//     if (dish.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`איך רשאי לבצע פעולה זו`) } };
//     }
//     //הסרת מנה מטבלת menuAction
//     const toInsert = flattenMenuAction(dish);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה בהשלמת פעולה: ${error.message}`) } };
//     }
//     console.log("הפעולה הושלימה בהצלחה:", data);
//     broadcastMessage({
//       type: 'dish',
//       action: 'delete',
//       payload: {
//         itemId: dish.actionData.itemId
//       }
//     });
//     return { status: 200, body: { success: true, data: "המנה הוסרה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //בחירת מנה זמינה
// //כל המשתמשים בתנאי שהיא זמינה
// export async function assignDish(dish: MenuAction, user: User) {
//   try {
//     const dishId = dish.actionData.itemId;
//     if (!dishId) {
//       return { status: 404, body: { success: false, error: (`לא סופק מזהה מנה`) } };
//     }
//     // שליפת המנה מהטבלה
//     const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('itemid', dishId);
//     if (dishError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת המנה: ${dishError.message}`) } };
//     }
//     if (!dishes || dishes.length === 0) {
//       return { status: 404, body: { success: false, error: (`המנה לא נמצאה`) } };
//     }
//     const lastDish = dishes[0];
//     // בדיקה שהמנה באמת זמינה
//     if (lastDish.assignedTo !== undefined) {
//       return { status: 404, body: { success: false, error: (`מנה זו כבר משוייכת לאדם אחר`) } };
//     }
//     //הוספת הבאת המנה בטבלת menuAction
//     dish.actionData.assignedTo = dish.userId;
//     const toInsert = flattenMenuAction(dish);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה במימוש פעולה: ${error.message}`) } };
//     }
//     console.log("הפעולה הושלמה בהצלחה:", data);

//     broadcastMessage({
//       type: 'dish',
//       action: 'assign',
//       payload: {
//         itemId: dish.actionData.itemId,
//         assignedUser: {
//           id: dish.userId,
//           name: dish.userId
//         }
//       }
//     });

//     return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //הסרת הבאת מנה
// //מי שלקח את המנה על עצמו
// export async function unassignDish(dish: MenuAction, user: User) {
//   try {
//     const dishId = dish.actionData.itemId;
//     // שליפת המנה מהטבלה
//     const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('itemid', dishId);
//     if (dishError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת המנה: ${dishError.message}`) } };
//     }
//     if (!dishes || dishes.length === 0) {
//       return { status: 404, body: { success: false, error: (`המנה לא נמצאה`) } };
//     }
//     const lastDish = dishes[0];
//     // בדיקה שהמנה באמת משוייכת לאותו משתמש
//     if (lastDish.assignedTo !== undefined) {
//       return { status: 404, body: { success: false, error: (`מנה זו כבר משוייכת לאדם אחר`) } };
//     }
//     //הסרת הבאת המנה בטבלת menuAction
//     const toInsert = flattenMenuAction(dish);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה במימוש פעולה: ${error.message}`) } };
//     }
//     console.log("הפעולה הושלמה בהצלחה:", data);
//     broadcastMessage({
//       type: 'dish',
//       action: 'unassign',
//       payload: {
//         itemId: dish.actionData.itemId
//       }
//     });
//     return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //הזזת סדר כרונולוגי של מנה או קטגוריה
// //רק המנהל
// export async function moveItem(act: MenuAction, user: User) {
//   try {
//     const eventId = act.eventId;
//     // שליפת האירוע מהטבלה
//     const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);
//     if (eventError) {
//       return { status: 404, body: { success: false, error: (`שגיאה בשליפת האירוע: ${eventError.message}`) } };
//     }
//     if (!events || events.length === 0) {
//       return { status: 404, body: { success: false, error: (`אירוע לא נמצא`) } };
//     }
//     const event = events[0];
//     // בדיקת הרשאה לפי מי שיצר את הארוע או לפי מנהל כללי
//     if (act.userId !== event.created_by || user?.role == 'administrator') {
//       return { status: 404, body: { success: false, error: (`אינך רשאי לבצע פעולה זו`) } };
//     }
//     // הוספת שורה לשינוי הפוזישן בטבלת MenuAction
//     const toInsert = flattenMenuAction(act);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       return { status: 404, body: { success: false, error: (`שגיאה במימוש פעולה: ${error.message}`) } };
//     }
//     console.log("הפעולה הושלמה בהצלחה:", data);
//     broadcastMessage({
//       type: 'dish',
//       action: 'moveItem',
//       payload: {
//         itemId: act.actionData.itemId
//       }
//     });
//     return { status: 200, body: { success: true, data: "הפעולה הושלמה בהצלחה" } };
//   }
//   catch (err) {
//     const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//     console.error(errorMessage);
//     return { status: 500, body: { success: false, error: errorMessage } };
//   }
// }

// //ביטול הפעולה האחרונה
// //כל המשתמשים
// export async function undoAction(act: MenuAction, user: User) {
//   //אין צורך ביותר מדי בדיקה כי כולם יכולים להוסיף מנה
//   if (act.actionData.isCategory) {
//     console.log("מנסה להוסיף את הפעולה ל־Supabase:", act);
//     const toInsert = flattenMenuAction3ForCategory(act);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       console.error(" שגיאה בביטול הפעולה:", error);
//       broadcastMessage({
//         type: 'category',
//         action: 'undo',
//         payload: {
//           itemId: act.actionData.itemId,
//           name: act.actionData.name
//         }
//       });
//       return { status: 404, body: { success: false, error: (`שגיאה בביטול הפעולה ${error.message}`) } };
//     } else {
//       console.log(" הפעולה בוטלה בהצלחה:", data);
//       return { status: 200, body: { success: true, data: data } };
//     }
//   }
//   else {
//     console.log("מנסה להוסיף את הפעולה ל־Supabase:", act);
//     const toInsert = flattenMenuAction2ForDish(act);
//     console.log(toInsert);
//     const { data, error } = await supabase.from("menuaction").insert([toInsert]);
//     if (error) {
//       console.error(" שגיאה בביטול הפעולה:", error);
//       broadcastMessage({
//         type: 'dish',
//         action: 'undo',
//         payload: {
//           itemId: act.actionData.itemId,
//           name: act.actionData.name
//         }
//       });
//       return { status: 404, body: { success: false, error: (`שגיאה בביטול הפעולה ${error.message}`) } };
//     } else {
//       console.log(" המנה נוספה בהצלחה:", data);
//       return { status: 200, body: { success: true, data: data } };
//     }
//   }
// }

// //פונקציות להחזרת אובייקט שטוח של menuAction
// export function flattenMenuAction(action: MenuAction) {
//   const data: MenuActionData = action.actionData;
//   return {
//     eventid: action.eventId,
//     userid: action.userId,
//     actiontype: action.actionType,
//     timestamp: action.timestamp,
//     // שדות מתוך actionData
//     itemid: action.actionType == 'add_category' || action.actionType == 'add_dish' ? null : data.itemId,
//     name: data.name,
//     notes: data.notes,
//     tags: data.tags,
//     assignedto: data.assignedTo,
//     categoryid: action.actionType == 'add_category' ? null : data.categoryId,
//     position: data.position,
//     newposition: data.newPosition,
//     iscategory: data.isCategory
//   };
// }

// //פונקציה להחזרת אובייקט שטוח למנה מסוג menuiten
// export function flattenMenuAction2ForDish(action: MenuAction) {
//   const data: MenuActionData = action.actionData;
//   return {
//     eventid: action.eventId,
//     userid: action.userId,
//     actiontype: action.actionType,
//     timestamp: action.timestamp,
//     // שדות מתוך actionData
//     name: data.name,
//     notes: data.notes,
//     tags: data.tags,
//     assignedto: data.assignedTo,
//     categoryid: data.categoryId,
//     position: data.position,
//     newposition: data.newPosition,
//     iscategory: data.isCategory
//   };
// }

// //פונקציה להחזרת אובייקט שטוח לקטגוריה מסוג menuiten
// export function flattenMenuAction3ForCategory(action: MenuAction) {
//   const data: MenuActionData = action.actionData;
//   return {
//     eventid: action.eventId,
//     userid: action.userId,
//     actiontype: action.actionType,
//     timestamp: action.timestamp,
//     // שדות מתוך actionData
//     name: data.name,
//     notes: data.notes,
//     tags: data.tags,
//     assignedto: data.assignedTo,
//     position: data.position,
//     newposition: data.newPosition,
//     iscategory: data.isCategory
//   };
// }

// export async function createMenuAction(menuAction: Omit<MenuAction, 'id'>): Promise<MenuAction> {
//   const flatMenuAction = {
//     eventId: menuAction.eventId,
//     userId: menuAction.userId,
//     actionType: menuAction.actionType,
//     timestamp: menuAction.timestamp,
//     ...menuAction.actionData,
//   };
//   const snakeCaseMenuAction = mapKeys(flatMenuAction, {
//     ...columnMappings.menuActions.toSnake,
//     ...columnMappings.menuActionsData.toSnake,
//   });
//   const { data, error } = await supabase
//     .from('menuaction')
//     .insert([snakeCaseMenuAction])
//     .select()
//     .single();
//   if (error) throw new Error(error.message);
//   if (!data) throw new Error('Failed to create menu action');
//   const base = mapKeys<MenuAction>(data, columnMappings.menuActions.toCamel);
//   const actionData = mapKeys<MenuActionData>(data, columnMappings.menuActionsData.toCamel);
//   return {
//     ...base,
//     timestamp: data.timestamp,
//     actionData: {
//       ...actionData,
//       name: data.name,
//       notes: data.notes,
//       tags: data.tags,
//       position: data.position,
//     },
//   };
// }

// // export async function getMenuActionById(id: string): Promise<MenuAction | null> {
// //   const { data, error } = await supabase
// //     .from('menuaction')
// //     .select('*')
// //     .eq('id', id)
// //     .single();
// //   if (error) {
// //     if (error.code === 'PGRST116') return null;
// //     throw new Error(error.message);
// //   }
// //   if (!data) return null;
// //   const base = mapKeys(
// //     {
// //       id: data.id,
// //       eventid: data.eventid,
// //       userid: data.userid,
// //       actiontype: data.actiontype,
// //       timestamp: data.timestamp,
// //     },
// //     toCamel
// //   );
// //   const actionData = mapKeys(
// //     {
// //       itemid: data.itemid,
// //       name: data.name,
// //       notes: data.notes,
// //       tags: data.tags,
// //       assignedto: data.assignedto,
// //       categoryid: data.categoryid,
// //       position: data.position,
// //       newposition: data.newposition,
// //       iscategory: data.iscategory,
// //     },
// //     toCamelData
// //   );
// //   return {
// //     ...base,
// //     actionData,
// //   };
// // }






const tableName = 'menuaction';
const { toCamel, toSnake } = columnMappings.menuActions;
const { toCamel: toCamelData, toSnake: toSnakeData } = columnMappings.menuActionsData;
export async function getAllMenuActions(): Promise<MenuAction[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('timestamp', { ascending: true });
  if (error) {
    console.log(error);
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
    .single();
  if (error) {
    if (error.code === 'PGRST116') return null;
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
export async function createMenuAction(menuAction: Omit<MenuAction, 'id'>): Promise<MenuAction> {
  const flatMenuAction = {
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
//בדיקת הרשאות
export async function canEditOrRemoveDish(eventId: string, userId: string): Promise<boolean> {
  const isCreatedBy = await getEventById(eventId);
  if (!isCreatedBy)
    return false;
  return isCreatedBy.createdBy === userId;
}

