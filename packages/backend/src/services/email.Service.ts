//email.Service
// ייבוא של nodemailer – ספרייה לשליחת מיילים
import nodemailer from 'nodemailer';
// ייבוא dotenv – כדי לטעון משתני סביבה מקובץ .env
import dotenv from 'dotenv';
dotenv.config(); // טוען את משתני הסביבה (EMAIL_USER, EMAIL_PASS) לקובץ process.env
// הגדרה של transporter – אובייקט דרכו שולחים מייל
const transporter = nodemailer.createTransport({
  service: 'gmail', // מציין שנשתמש בשירות Gmail
  auth: {
    user: process.env.EMAIL_USER, // כתובת השולח (מה .env)
    pass: process.env.EMAIL_PASS  // סיסמה לאפליקציה (App Password)
  },
  tls: {
    rejectUnauthorized: false // מונע שגיאות של תעודות SSL. מתאים לפיתוח בלבד!
  }
});
// ממשק שמגדיר את מבנה התוצאה שהפונקציה תחזיר
interface SendMailResult {
  success: boolean;     // האם השליחה הצליחה
  error?: Error;        // אם נכשל – תכיל את השגיאה
}
function isValidEmail(email: string): boolean {                     // פונקציה שבודקת אם כתובת האימייל חוקית
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;                        // תבנית רגולרית בסיסית לאימייל
  const MIN_LENGTH = 6;                                             // מינימום אורך לאימייל
  const MAX_LENGTH = 320;                                           // מקסימום אורך לפי תקן

  if (!regex.test(email)) return false;                             // אם לא תואם לרג'קס – לא חוקי
  if (email.length < MIN_LENGTH || email.length > MAX_LENGTH)       // אם קצר מדי או ארוך מדי
    return false;

  const invalidEmails = ['fake@example.com', 'noreply@nowhere.com', 'abc@xyz.com']; // רשימת מיילים חסומים
  if (invalidEmails.includes(email.toLowerCase())) return false;    // אם האימייל נמצא ברשימה – פסול

  return true;                                                      // אם עבר את כל הבדיקות – תקין
}

export async function sendMail(
  to: string,
  subject: string,
  text: string
): Promise<SendMailResult> {                                        // פונקציית שליחת מייל אסינכרונית
  if (!isValidEmail(to)) {                                          // בדיקה אם המייל לא תקין
    const error = new Error(`❌ כתובת מייל לא תקינה או חשודה: ${to}`); // יצירת הודעת שגיאה
    console.log(error.message);                                     // הדפסת השגיאה ללוג
    return { success: false, error };                               // החזרת כישלון
  }

  try {
    await transporter.sendMail({                                    // שליחת המייל בפועל
      from: `'מנהל אירועים' <${process.env.EMAIL_USER}>`,          // כתובת השולח (מתוך env)
      to,                                                           // כתובת היעד
      subject,                                                      // נושא המייל
      text                                                          // תוכן טקסטואלי
    });

    console.log(`✅ המייל נשלח אל ${to}`);                          // לוג הצלחה
    return { success: true };                                       // החזרת הצלחה
  } catch (error) {
    console.log(`❌ שליחת המייל נכשלה אל ${to}`, error);           // הדפסת שגיאה בלוג
    return { success: false, error: error as Error };               // החזרת שגיאה כאובייקט Error
  }
}

