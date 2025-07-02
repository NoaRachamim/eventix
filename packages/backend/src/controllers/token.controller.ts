import { Request, Response } from 'express';
import { tokenService } from '../services/token.service';

export const tokenController = {
  getTestToken: (req: Request, res: Response) => {
    const { id, email } = req.query;

    if (!id || !email || typeof id !== 'string' || typeof email !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid id/email' });
    }

    const token = tokenService.generateToken({ id, email });
    res.json({ token });
  }
};
