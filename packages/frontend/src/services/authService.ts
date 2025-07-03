 
 import { apiService } from './apiServices';

export async function registerUser(payload: {
  username: string;
  email: string;
  password: string;
  language?: 'he' | 'en';
  dietaryRestrictions?: string[];
}) {
  const response = await apiService.post('/users/register', payload);
  return response.data;
}

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// class AuthService {
//   // רישום משתמש דרך גוגל
//   async registerGoogleUser(token: string, res: Response) {
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();

//     if (!payload || !payload.sub || !payload.email || !payload.name) {
//       throw new Error('Invalid Google token');
//     }

//     // בדיקה אם המשתמש כבר קיים לפי Google ID
//     const existingUser = await findUserByGoogleId(payload.sub);
//     if (existingUser) {
//       const jwtPayload = { id: existingUser.id, email: existingUser.email };
//       setAuthCookies(res, jwtPayload);
//       return { isNewUser: false, user: existingUser };
//     }

//     // בדיקה אם המייל כבר קיים במערכת
//     const existingEmailUser = await getUserByEmail(payload.email);
//     if (existingEmailUser) {
//       throw new Error('Email is already registered with another account');
//     }

//     // יצירת משתמש חדש
//     const newUser = await createUser({
//       name: payload.name,
//       email: payload.email,
//       googleId: payload.sub,
//       language: 'he',
//       createdAt: new Date(),
//       updatedAt: new Date(),
//       role: 'user', // חובה לפי המודל שלך
//       // אל תשלח dietaryRestrictions כאן!
//     });

//     const jwtPayload = { id: newUser.id, email: newUser.email };
//     setAuthCookies(res, jwtPayload);

//     return { isNewUser: true, user: newUser };
//   }

//   /**
//    * רישום משתמש רגיל (אימייל+סיסמה)
//    */
//   async registerUser(
//     payload: {
//       username: string;
//       email: string;
//       password: string;
//       language?: 'he' | 'en';
//       dietaryRestrictions?: string[];
//     },
//     res: Response
//   ) {
//     // בדיקה אם המשתמש כבר קיים
//     const existingUser = await getUserByEmail(payload.email);
//     if (existingUser) {
//       throw new Error('User already exists');
//     }

//     // הצפנת סיסמה
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(payload.password, saltRounds);

//     // הכנת אובייקט משתמש לשמירה
//     const userToSave = {
//       name: payload.username,
//       email: payload.email,
//       passwordHash: hashedPassword, // שם שדה נכון!
//       language: payload.language ?? 'he',
//       createdAt: new Date(),
//       updatedAt: new Date(),
//       role: 'user', // חובה לפי המודל שלך
//       // אל תשלח dietaryRestrictions כאן!
//     };

//     // שמירת המשתמש במסד הנתונים
//     const createdUser = await createUser(userToSave);

//     // שמירת הגבלות תזונה אם יש
//     // if (payload.dietaryRestrictions && payload.dietaryRestrictions.length > 0) {
//     //   await saveUserDietaryRestrictions(createdUser.id, payload.dietaryRestrictions);
//     // }

//     // קביעת עוגיות התחברות
//     setAuthCookies(res, {
//       id: createdUser.id,
//       email: createdUser.email,
//     });
//     return { success: true };
//   }
// }

// export default new AuthService();