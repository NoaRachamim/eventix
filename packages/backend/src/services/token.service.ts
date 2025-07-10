import jwt from 'jsonwebtoken';

export const tokenService = {
  generateToken: (payload: { id: string; email: string }) => {
    const secret = process.env.JWT_SECRET || 'your-default-secret';
    return jwt.sign(payload, secret, { expiresIn: '1h' });
  }
};
