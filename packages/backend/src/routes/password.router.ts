import { Router } from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const router = Router();

const codes: Record<string, string> = {}; // שמירת קודים זמניים בזיכרון

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: { rejectUnauthorized: false }
});

// שלב 1: שליחת קוד למייל
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Email required' });

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  codes[email] = code;

  try {
    await transporter.sendMail({
      from: `"Eventix" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'קוד לאיפוס סיסמה',
      text: `קוד האימות שלך הוא: ${code}`
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

// שלב 2: בדיקת קוד ואיפוס סיסמה
router.post('/reset-password', async (req, res) => {
  const { email, code, newPassword } = req.body;
  if (!email || !code || !newPassword) return res.status(400).json({ success: false });

  if (codes[email] !== code) return res.status(400).json({ success: false, message: 'קוד שגוי' });

  // כאן תבצעי עדכון סיסמה ב-DB (לפי המערכת שלך)
  // await updateUserPassword(email, newPassword);

  delete codes[email];
  res.json({ success: true });
});

export default router;