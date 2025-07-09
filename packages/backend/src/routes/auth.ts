// // import { Router } from 'express';
// // import jwt from 'jsonwebtoken';
// // import bcrypt from 'bcryptjs';

// // const mockUsers = [
// //   {
// //     id: '1',
// //     name: 'Test User',
// //     email: 'test@test.com',
// //     passwordHash: bcrypt.hashSync('123456', 10),
// //     language: 'en',
// //     dietaryRestrictions: [],
// //     createdAt: new Date(),
// //     updatedAt: new Date()
// //   },
// //   {
// //     id: '2',
// //     name: 'Another User',
// //     email: 'another@test.com',
// //     passwordHash: bcrypt.hashSync('1254588', 10),
// //     language: 'he',
// //     dietaryRestrictions: [],
// //     createdAt: new Date(),
// //     updatedAt: new Date()
// //   }
// // ];

// // const router = Router();

// // function getUserByEmail(email: string) {
// //   return mockUsers.find(u => u.email === email) || null;
// // }

// // router.post('/login', async (req, res) => {
// //   const { email, password } = req.body;
// //   try {
// //     const user = getUserByEmail(email);
// //     if (!user) {
// //       return res.status(401).json({ success: false, error: 'User not found' });
// //     }

// //     const isMatch = await bcrypt.compare(password, user.passwordHash);
// //     if (!isMatch) {
// //       return res.status(401).json({ success: false, error: 'Invalid password' });
// //     }

// //     const token = jwt.sign(
// //       { userId: user.id, email: user.email },
// //       process.env.JWT_SECRET || 'devsecret',
// //       { expiresIn: '2h' }
// //     );

// //     res.json({ success: true, token });
// //   } catch (error) {
// //     res.status(500).json({ success: false, error: 'Server error' });
// //   }
// // });

// // // שינוי סיסמה - מוגן בטוקן
// // router.post('/change-password', async (req, res) => {
// //   // 1. קבלת הטוקן מה-headers
// //   const auth = req.headers.authorization;
// //   if (!auth) return res.status(401).json({ success: false, error: 'No token' });
// //   const token = auth.split(' ')[1];

// //   try {
// //     // 2. בדיקת הטוקן
// //     const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret') as any;
// //     const user = mockUsers.find(u => u.id === payload.userId);
// //     if (!user) return res.status(401).json({ success: false, error: 'User not found' });

// //     // 3. קבלת הסיסמאות מה-body
// //     const { currentPassword, newPassword } = req.body;
// //     if (!currentPassword || !newPassword) {
// //       return res.status(400).json({ success: false, error: 'Missing fields' });
// //     }

// //     // 4. בדיקת הסיסמה הנוכחית
// //     const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
// //     if (!isMatch) {
// //       return res.status(401).json({ success: false, error: 'Current password incorrect' });
// //     }

// //     // 5. בדיקת חוזק בסיסית
// //     if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
// //       return res.status(400).json({ success: false, error: 'Password must be at least 8 chars, include a number and uppercase letter' });
// //     }

// //     // 6. עדכון הסיסמה (ב-mockUsers)
// //     user.passwordHash = await bcrypt.hash(newPassword, 10);
// //     user.updatedAt = new Date();

// //     // 7. (אופציונלי) שליחת מייל אישור (כאן רק הדפסה ללוג)
// //     console.log(`Email sent to ${user.email}: Your password was changed.`);

// //     res.json({ success: true, message: 'Password changed successfully' });
// //   } catch (error) {
// //     res.status(401).json({ success: false, error: 'Invalid or expired token' });
// //   }
// // });

// // export default router;

// import { Router } from 'express';
// import { createClient } from '@supabase/supabase-js';
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';

// const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!
// );

// const router = Router();

// // פונקציה שמחזירה משתמש לפי אימייל, וממפה password_hash ל-passwordHash
// // async function getUserByEmail(email: string) {
// //   console.log(`:blue_circle: Fetching user by email: ${email}`);
// //   const { data, error } = await supabase
// //     .from('users')
// //     .select('*')
// //      .ilike('email', email.trim())
// //     .single();
// //     if (error) {
// //     console.error(':red_circle: Failed to fetch events from Supabase:', error);
// //     throw new Error(error.message);
// //   }
// //   // if (error || !data) {
// //   //   console.error('Error fetching user:', error);
// //   //   return null;
// //   // }
  
// //   return {
// //     ...data,
// //     passwordHash: data.password_hash,
// //   };
// // }
// async function getUserByEmail(email: string) {
//   console.log(`:blue_circle: Fetching user by email: ${email}`);
//   const { data, error } = await supabase
//     .from('users')
//     .select('*')
//     .ilike('email', email.trim())
//     .limit(1); // מוגבל לשורה אחת במקום להשתמש ב-single()

//   if (error) {
//     console.error(':red_circle: Failed to fetch user from Supabase:', error);
//     throw new Error(error.message);
//   }

//   if (data.length === 0) {
//     console.error(':red_circle: No user found with this email:', email);
//     throw new Error('No user found with this email');
//   }

//   return data[0]; // החזר את המשתמש הראשון (היחיד) אם הוא קיים
// }

// router.post('/login', async (req, res) => {
//   console.log('before getUserByEmail');
//   const { email, password } = req.body;
//   try {
//     const user = await getUserByEmail(email);
//     if (!user) {
//       return res.status(401).json({ success: false, error: 'User not found' });
//     }

//     const isMatch = await bcrypt.compare(password, user.passwordHash);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, error: 'Invalid password' });
//     }

//     const token = jwt.sign(
//       { userId: user.id, email: user.email },
//       process.env.JWT_SECRET || 'devsecret',
//       { expiresIn: '2h' }
//     );

//     res.cookie('token', token, {
//       httpOnly: true, // לא נגיש ב-JS בצד לקוח
//       secure: process.env.NODE_ENV === 'production', // רק ב-https בפרודקשן
//       sameSite: 'lax', // או 'strict'/'none' לפי הצורך
//     });

//     res.json({ success: true, token });
//   } catch (error) {
//     res.status(500).json({ success: false, error: 'Server error' });
//   }
// });

// // שינוי סיסמה - מוגן בטוקן
// router.post('/change-password', async (req, res) => {
//   const auth = req.headers.authorization;
//   if (!auth) return res.status(401).json({ success: false, error: 'No token' });
//   const token = auth.split(' ')[1];

//   try {
//     const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret') as any;
//     // שליפת המשתמש מה-DB לפי userId
//     const { data: userData, error } = await supabase
//       .from('users')
//       .select('*')
//       .eq('id', payload.userId)
//       .single();
//     if (error || !userData) return res.status(401).json({ success: false, error: 'User not found' });

//     const user = { ...userData, passwordHash: userData.password_hash };

//     const { currentPassword, newPassword } = req.body;
//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({ success: false, error: 'Missing fields' });
//     }

//     const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, error: 'Current password incorrect' });
//     }

//     if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
//       return res.status(400).json({ success: false, error: 'Password must be at least 8 chars, include a number and uppercase letter' });
//     }

//     const newHash = await bcrypt.hash(newPassword, 10);
//     // עדכון הסיסמה ב-DB (שימי לב: password_hash ולא passwordHash)
//     const { error: updateError } = await supabase
//       .from('users')
//       .update({ password_hash: newHash, updated_at: new Date().toISOString() })
//       .eq('id', user.id);
//     if (updateError) {
//       return res.status(500).json({ success: false, error: 'Failed to update password' });
//     }

//     res.json({ success: true, message: 'Password changed successfully' });
//   } catch (error) {
//     res.status(401).json({ success: false, error: 'Invalid or expired token' });
//   }
// });

// export default router;


import { authMiddleware } from '../middlewares/authMiddleware';
import { Router } from 'express';
import { authController } from '../controllers/auth.controller';

const router = Router();

router.post('/login', authController.login);
router.post('/changePassword', authController.changePassword);
router.get('/auth/user', authMiddleware, authController.getAuthenticatedUser);
export default router;









