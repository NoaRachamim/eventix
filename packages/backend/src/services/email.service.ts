import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

export async function sendMail(to: string, subject: string, text: string) {
  try {
    await transporter.sendMail({
      from: `'מנהל אירועים' <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text
    });
    console.log(`${to} המייל נשלח אל`);
    return { success: true };
  } catch (error) {
    console.log(`${to} שליחת המייל נכשלה אל`, error);
    return { success: false, error: error as Error };
  }
}