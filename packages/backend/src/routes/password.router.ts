import { Router } from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getUserByEmail, updateUser } from '../services/users.service';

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
  const { token, newPassword } = req.body;
  if (!token || !newPassword) return res.status(400).json({ success: false });

  try {
    const JWT_SECRET = process.env.JWT_SECRET!;
    const payload = jwt.verify(token, JWT_SECRET) as { email: string };

    const user = await getUserByEmail(payload.email);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await updateUser(user.id, { passwordHash: hashedPassword });

    res.json({ success: true });
  } catch (err: any) {
    res.status(400).json({ success: false, message: 'Invalid or expired token' });
  }
});

export default router;