import { Request, Response, NextFunction } from 'express';

// אפשר להרחיב את טיפוס הבקשה כדי ש-TypeScript יכיר את req.user
declare module 'express-serve-static-core' {
  interface Request {
    user?: { id: string };
  }
}

// Middleware שמוסיף req.user לפי header (לבדיקות/פיתוח)
export function authenticateUser(req: Request, res: Response, next: NextFunction) {
  const userId = req.header('x-user-id');
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized: No user ID provided' });
  }
  req.user = { id: userId };
  next();
}