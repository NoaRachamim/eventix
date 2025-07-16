
import { Router } from 'express';
import { usersController } from '../controllers/users.controller'; // תיקון שם הקובץ ל-users.controller
import { AuthController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import { upload } from '../middlewares/upload.middleware';
import { clearAuthCookies } from '../services/users.service';

const router: Router = Router();

// עדכון משתמש
router.get('/accountNum/:id', usersController.getUserAccountNumber);
router.put('/update/:id', usersController.updateUser);

// שליפת משתמש מחובר (השארתי רק נתיב אחד)
router.get('/auth/user', authMiddleware, usersController.getAuthenticatedUser);

// אימות טוקן גוגל
router.post('/verifyGoogleToken', usersController.verifyGoogleToken);

// הרשמה והתחברות
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// שינוי סיסמה
router.post('/changePassword', authMiddleware, usersController.changePassword);

// קישור/ניתוק חשבון גוגל
router.post('/link-google', authMiddleware, usersController.linkGoogleAccount);
router.post('/unlink-google', authMiddleware, usersController.unlinkGoogle);

// העלאת תמונת פרופיל
router.post('/:userId/uploadImage', upload.single('image'), usersController.uploadImage);

// שליפת משתמשים
router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUserById);
router.get('/:email', usersController.getUserByEmail);
router.get('/getUserDietaryRestrictions/:id', usersController.getUserDietaryRestrictions);

// הסרת תמונה
router.delete('/:userId/removeImage', usersController.removeImage);

// התנתקות
router.post('/logout', async (req, res) => {
  try {
    clearAuthCookies(res);
    res.status(200).json({ message: 'התנתקת בהצלחה!' });
  } catch (error: any) {
    console.error('שגיאה במהלך ההתנתקות:', error);
    res.status(500).json({ message: 'שגיאה בניתוק מהשרת.' });
  }
});

export default router;