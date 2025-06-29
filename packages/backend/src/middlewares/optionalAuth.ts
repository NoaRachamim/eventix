// middlewares/optionalAuth.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  userId: string;
  email?: string;
}

export const optionalAuthMiddleware = (
  req: Request & { user?: JwtPayload },
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;

  if (!token) {
    return next(); // המשך בלי משתמש
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    console.log("Authenticated user:", req.user);
  } catch (error) {
    // אם הטוקן לא תקין – המשך בלי משתמש
    console.log("not user:", req.user);
    console.warn("Invalid token, continuing unauthenticated");
  }

  next();
};
