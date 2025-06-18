// // import bcrypt from 'bcryptjs';
// // import { databaseService } from './database';

// // export interface User {
// //   id?: string;
// //   name: string;
// //   email: string;
// //   password_hash: string;
// //   google_id?: string;
// //   language?: 'he' | 'en';
// //   created_at?: string;
// //   updated_at?: string;
// // }

// // export interface RegisterPayload {
// //   username: string;
// //   email: string;
// //   password: string;
// //   language?: 'he' | 'en';
// // }

// // export async function registerUser(payload: RegisterPayload): Promise<Omit<User, 'password_hash'>> {
// //   const existingUser = await databaseService.getUserByEmail(payload.email);
// //   if (existingUser) {
// //     throw new Error("User already exists");
// //   }
// //   const saltRounds = 10;
// //   const hashedPassword = await bcrypt.hash(payload.password, saltRounds);
// //   const userToSave: Omit<User, 'id' | 'created_at' | 'updated_at' | 'google_id'> = {
// //     name: payload.username,
// //     email: payload.email,
// //     password_hash: hashedPassword,
// //     language: payload.language || 'en',
// //   };
// //   const createdUser = await databaseService.createUser(userToSave);
// //   console.log('User registered in Supabase:', createdUser);
// //   const { password_hash, ...userWithoutPassword } = createdUser;
// //   return userWithoutPassword;
// // }

// // export async function getAllUsers(): Promise<Omit<User, 'password_hash'>[]> {
// //   const users = await databaseService.getAllUsers();
// //   return users.map(u => {
// //     const { password_hash, ...userWithoutPassword } = u;
// //     return userWithoutPassword;
// //   });
// // } 
// import bcrypt from 'bcryptjs';
// import { databaseService } from './database';

// export interface User {
//   id?: string;
//   name: string;
//   email: string;
//   password_hash: string;
//   google_id?: string;
//   language?: 'he' | 'en';
//   created_at?: string;
//   updated_at?: string;
// }

// export interface RegisterPayload {
//   username: string;
//   email: string;
//   password: string;
//   language?: 'he' | 'en';
// }

// export async function registerUser(payload: RegisterPayload): Promise<Omit<User, 'password_hash'>> {
//   const existingUser = await databaseService.getUserByEmail(payload.email);
//   if (existingUser) {
//     throw new Error("User already exists");

//   const saltRounds = 10;
//   const hashedPassword = await bcrypt.hash(payload.password, saltRounds);
//   const userToSave: Omit<User, 'id' | 'created_at' | 'updated_at' | 'google_id'> = {
//     name: payload.username,
//     email: payload.email,
//     password_hash: hashedPassword,
//     language: payload.language || 'en',
//   };
//   const createdUser = await databaseService.createUser(userToSave);
//   console.log('User registered in Supabase:', createdUser);
//   const { password_hash, ...userWithoutPassword } = createdUser;
//   return userWithoutPassword;
// }

// export async function getAllUsers(): Promise<Omit<User, 'password_hash'>[]> {
//   const users = await databaseService.getAllUsers();
//   return users.map(u => {
//     const { password_hash, ...userWithoutPassword } = u;
//     return userWithoutPassword;
//   });
// }  שלך
// import { supabase } from './database.service'; // או הנתיב הנכון לקובץ שמכיל את הקוד ששלחת

// interface GoogleUserInput {
//   googleId: string;
//   email: string;
//   name: string;
// }

// class AuthService {
//   async registerGoogleUser(input: GoogleUserInput) {
//     // בדיקה אם המשתמש כבר קיים
//     const { data: existingUser, error: selectError } = await supabase
//       .from('users')
//       .select('*')
//       .eq('google_id', input.googleId)
//       .single();

//     if (selectError && selectError.code !== 'PGRST116') {
//       // שגיאה שאינה 404 (לא נמצא)
//       throw new Error('Database error: ' + selectError.message);
//     }

//     if (existingUser) {
//       throw new Error('User already exists. Please login.');
//     }

//     // יצירת המשתמש עם ערכי ברירת מחדל
//     const newUserData = {
//       google_id: input.googleId,
//       email: input.email,
//       name: input.name,
//       created_at: new Date().toISOString(),
//       updated_at: new Date().toISOString(),
//       language: 'en', // ברירת מחדל
//       dietary_restrictions: '', // ברירת מחדל
//     };

//     const { data, error: insertError } = await supabase
//       .from('users')
//       .insert(newUserData)
//       .single();

//     if (insertError) {
//       throw new Error('Failed to create user: ' + insertError.message);
//     }

//     return data;
//   }
// }

// export default new AuthService();
// import { OAuth2Client } from 'google-auth-library';
// import { createUser, findUserByGoogleId } from '../services/users.service';

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// class AuthService {
//   async registerGoogleUser(token: string) {
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     if (!payload || !payload.sub || !payload.email || !payload.name) {
//       throw new Error('Invalid Google token payload');
//     }

//     const googleId = payload.sub;
//     const email = payload.email;
//     const name = payload.name;


//     const existingUser = await findUserByGoogleId(googleId);

//     if (existingUser) {
//       return { isNewUser: false };
//     }

//     const newUser = await createUser({
//       googleId,
//       email,
//       name,
//       createdAt: new Date(), 
//       updatedAt: new Date(),
//       language: 'he',

//     });

//     return { isNewUser: true, user: newUser };
//   }
// }

// export default new AuthService();
import { OAuth2Client } from 'google-auth-library';
import { createUser, findUserByGoogleId, getUserByEmail } from '../services/users.service';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

class AuthService {
  
 async registerGoogleUser(token: string) {
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  if (!payload || !payload.sub || !payload.email || !payload.name) {
    throw new Error('Invalid Google token');
  }

  // בדיקת משתמש קיים לפי googleId
  const existingUser = await findUserByGoogleId(payload.sub);

  if (existingUser) {
    // אם המשתמש כבר קיים, מחזירים גם טוקן JWT משלכם
    const jwtPayload = { id: existingUser.id, email: existingUser.email };
    const jwtToken = jwt.sign(jwtPayload, process.env.JWT_SECRET!, { expiresIn: '1h' });

    return { isNewUser: false, user: existingUser, token: jwtToken };
  }

  // אם לא קיים משתמש עם אותו googleId, בדוק אם יש משתמש עם אותו אימייל
  const existingEmailUser = await getUserByEmail(payload.email);
  if (existingEmailUser) {
    throw new Error('Email is already registered with another account');
  }

  // יצירת משתמש חדש
  const newUser = await createUser({
    name: payload.name,
    email: payload.email,
    googleId: payload.sub,
    language: 'he', // או לפי ברירת מחדל
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  // יצירת JWT משלכם
  const jwtPayload = { id: newUser.id, email: newUser.email };
  const jwtToken = jwt.sign(jwtPayload, process.env.JWT_SECRET!, { expiresIn: '1h' });

  return { isNewUser: true, user: newUser, token: jwtToken };
}
  

async registerUser(payload: { username: string; email: string; password: string; language?: string }) {
  const existingUser = await getUserByEmail(payload.email);
  if (existingUser) {
    throw new Error('User already exists');
  }

  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(payload.password, saltRounds);

  const userToSave = {
    name: payload.username,
    email: payload.email,
    password_hash: hashedPassword,
    language: payload.language as 'he' | 'en',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const createdUser = await createUser(userToSave);

  // מחיקת הסיסמה מהאובייקט
  const { passwordHash, ...userWithoutPassword } = createdUser;

  // ✅ יצירת טוקן
  const token = jwt.sign(
    {
      id: createdUser.id,
      email: createdUser.email,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: '7d' }
  );

  // מחזירים גם את הטוקן וגם את פרטי המשתמש
  return {
    token,
    user: userWithoutPassword,
  };
}

}

export default new AuthService();
