import { createClient } from "@supabase/supabase-js";
import { MenuAction } from "@eventix/shared";

//בעיקרון צריך לקחת את זה מהבת שרשמה אני לא אמורה לכתוב את זה לבד
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);




//הוספת קטגוריה
//רק מנהל
export async function addCategory(cat: MenuAction) {
    try {
      const eventId = cat.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        // בדיקת הרשאה לפי מי שיצר את הארוע
      if (cat.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

        // הוספת קטגוריה לטבלה menuaction
      const { data, error } = await supabase.from("menuaction").insert([cat]);

      if (error) {
        throw new Error(`שגיאה בהוספת הקטגוריה: ${error.message}`);
      }

      console.log("הקטגוריה נוספה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//עדכון קטגוריה
//רק מנהל
export async function updateCategory(cat:MenuAction) {
    try {
      const eventId = cat.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        // בדיקת הרשאה לפי מי שיצר את הארוע
      if (cat.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

        // הוספת שורה לעדכון קטגוריה בטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([cat]);

      if (error) {
        throw new Error(`שגיאה בהשלמת פעולה: ${error.message}`);
      }

      console.log("הקטגוריה עודכנה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//מחיקת קטגוריה
//רק מנהל
export async function removeCategory(cat: MenuAction) {
    try {
      const eventId = cat.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        // בדיקת הרשאה לפי מי שיצר את הארוע
      if (cat.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

        // הוספת שורה להסרת קטגוריה מטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([cat]);

      if (error) {
        throw new Error(`שגיאה בהשלמת פעולה: ${error.message}`);
      }

      console.log("הקטגוריה הוסרה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//הוספת מנה
//כל המשתמשים
export async function addDish(dish: MenuAction) {
  //אין צורך ביותר מדי בדיקה כי כולם יכולים להוסיף מנה
  //לבדוק אם לעשות בדיקת תקינות של השם של המנה

  const { data, error } = await supabase.from("menuaction").insert([dish]);
  console.log("מנסה להוסיף את הפעולה ל־Supabase:", dish);

  if (error) {
      console.error(" שגיאה בהוספת המנה:", error);
  } else {
      console.log(" המנה נוספה בהצלחה:", data);
  }
}

//עדכון מנה
//רק מנהל
export async function updateDish(dish:MenuAction) {
  try {
      const eventId = dish.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        //בדיקת הרשאה לפי מי שיצר את הארוע
      if (dish.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

        // הוספת שורה לעדכון מנה בטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([dish]);

      if (error) {
        throw new Error(`שגיאה בהשלמת פעולה: ${error.message}`);
      }

      console.log("המנה עודכנה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//הסרת מנה
//רק מנהל
export async function removeDish(dish: MenuAction) {
    try {
      const eventId = dish.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        // בדיקת הרשאה לפי מי שיצר את הארוע
      if (dish.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

        //הסרת מנה מטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([dish]);

      if (error) {
        throw new Error(`שגיאה בהוספת פעולה: ${error.message}`);
      }

      console.log("הפעולה נוספה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//בחירת מנה זמינה
//כל המשתמשים בתנאי שהיא זמינה
export async function assignDish(dish: MenuAction) {
    try {
      const dishId = dish.id;

        // שליפת המנה מהטבלה
      const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('id', dishId);

      if (dishError) {
        throw new Error(`שגיאה בשליפת המנה: ${dishError.message}`);
      }

      if (!dishes || dishes.length === 0) {
        throw new Error("המנה לא נמצאה");
      }

      const lastDish = dishes[0];

      
        // בדיקה שהמנה באמת זמינה
      if (dish.actionData.assignedTo !== null) {
        throw new Error("מנה זו כבר משוייכת לאדם אחר");
      }


      //הוספת הבאת המנה בטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([dish]);

      if (error) {
        throw new Error(`שגיאה במימוש פעולה: ${error.message}`);
      }

      console.log("הפעולה הושלמה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//הסרת הבאת מנה
//מי שלקח את המנה על עצמו
export async function unassignDish(dish: MenuAction,user:string) {
    try {
      const dishId = dish.id;

        // שליפת המנה מהטבלה
      const { data: dishes, error: dishError } = await supabase.from('menuaction').select('*').eq('id', dishId);

      if (dishError) {
        throw new Error(`שגיאה בשליפת המנה: ${dishError.message}`);
      }

      if (!dishes || dishes.length === 0) {
        throw new Error("המנה לא נמצאה");
      }

      const lastDish = dishes[0];

      
        // בדיקה שהמנה באמת משוייכת לאותו משתמש
      if (dish.actionData.assignedTo !== user) {
        throw new Error("מנה זו לא משוייכת אליך");
      }

      //הסרת הבאת המנה בטבלת menuAction
      const { data, error } = await supabase.from("menuaction").insert([dish]);

      if (error) {
        throw new Error(`שגיאה במימוש פעולה: ${error.message}`);
      }

      console.log("הפעולה הושלמה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}

//הזזת סדר כרונולוגי של מנה או קטגוריה
//רק המנהל
export async function moveItem(act:MenuAction) {
    // if(act.actionData.isCategory)
    //     moveCategory(act);
    // moveDish(act);
    try {
      const eventId = act.eventId;

        // שליפת האירוע מהטבלה
      const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

      if (eventError) {
        throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
      }

      if (!events || events.length === 0) {
        throw new Error("אירוע לא נמצא");
      }

      const event = events[0];

        // בדיקת הרשאה לפי מי שיצר את הארוע
      if (act.userId !== event.created_by) {
        throw new Error("אינך רשאי לבצע פעולה זו");
      }

      // הוספת שורה לשינוי הפוזישן בטבלת MenuAction
      const { data, error } = await supabase.from("menuaction").insert([act]);

      if (error) {
        throw new Error(`שגיאה במימוש פעולה: ${error.message}`);
      }

      console.log("הפעולה הושלמה בהצלחה:", data);
    } 
    catch (err) {
        const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
        console.error(errorMessage);
    }
}







//לבדוק עם מיכל שזה בסדר

// //שינוי הפוזישן של קטגוריה
// export async function moveCategory(cat:MenuAction) {
//     try {
//       const eventId = cat.eventId;

//         // שליפת האירוע מהטבלה
//       const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

//       if (eventError) {
//         throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
//       }

//       if (!events || events.length === 0) {
//         throw new Error("אירוע לא נמצא");
//       }

//       const event = events[0];

//         // בדיקת הרשאה לפי מי שיצר את הארוע
//       if (cat.userId !== event.created_by) {
//         throw new Error("אינך רשאי לבצע פעולה זו");
//       }

//       // הוספת שורה לשינוי הפוזישן בטבלת MenuAction
//       const { data, error } = await supabase.from("menuaction").insert([cat]);

//       if (error) {
//         throw new Error(`שגיאה במימוש פעולה: ${error.message}`);
//       }

//       console.log("הפעולה הושלמה בהצלחה:", data);
//     } 
//     catch (err) {
//         const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//         console.error(errorMessage);
//     }
// }

// //שינוי הפוזישן של מנה
// export async function moveDish(dish:MenuAction) {
//     try {
//       const eventId = dish.eventId;

//         // שליפת האירוע מהטבלה
//       const { data: events, error: eventError } = await supabase.from('events').select('*').eq('id', eventId);

//       if (eventError) {
//         throw new Error(`שגיאה בשליפת האירוע: ${eventError.message}`);
//       }

//       if (!events || events.length === 0) {
//         throw new Error("אירוע לא נמצא");
//       }

//       const event = events[0];

//         // בדיקת הרשאה לפי מי שיצר את הארוע
//       if (dish.userId !== event.created_by) {
//         throw new Error("אינך רשאי לבצע פעולה זו");
//       }

//       // הוספת שורה לשינוי הפוזישן בטבלת MenuAction
//       const { data, error } = await supabase.from("menuaction").insert([dish]);

//       if (error) {
//         throw new Error(`שגיאה במימוש פעולה: ${error.message}`);
//       }

//       console.log("הפעולה הושלמה בהצלחה:", data);
//     } 
//     catch (err) {
//         const errorMessage = (err instanceof Error) ? err.message : "שגיאה לא מזוהה";
//         console.error(errorMessage);
//     }
// }
