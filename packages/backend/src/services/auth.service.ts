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
