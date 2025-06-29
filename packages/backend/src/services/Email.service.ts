
import  nodemailer from 'nodemailer';
import dotenv from 'dotenv'
import { error } from 'console';

dotenv.config();

const transporter=nodemailer.createTransport({
    service:'gmail',
    auth:{
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
    tls: {
    rejectUnauthorized: false
  }
});
interface SendMailResult {
  success: boolean;
  error?: Error;
}
export async function sendMail(to:string,subject:string,text:string):Promise<SendMailResult> {
    try{
        await transporter.sendMail({
            from:`'מנהל אירועים'<${process.env.EMAIL_USER}>`,
            to,
            subject,
            text
        });
        console.log(`${to}המייל נשלח אל`);
        return { success: true };
    }
    catch(error)
    {
         console.log(`${to}שליחת המייל נכשלה אל `,error);
         return { success: false ,error: error as Error };
    }
}
