import { Request, Response } from 'express';
import { getUserByEmail } from '../services/auth.service';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
export const authController = {
  login: async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        debugger;
      const user = await getUserByEmail(email);
      
      if (!user || !user.passwordHash) {
        return res.status(401).json({ success: false, error: 'User not found' });
      }
      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        console.log('Password mismatch:', { password, passwordHash: user.passwordHash });
        return res.status(401).json({ success: false, error: 'Invalid password' });
      }
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET || 'devsecret',
        { expiresIn: '2h' }
      );
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Server error' });
    }
  },
};





