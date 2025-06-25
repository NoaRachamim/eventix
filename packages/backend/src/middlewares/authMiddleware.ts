import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
interface JwtPayload {
  userId: string;
  email?: string;
}
const MAX_INACTIVITY_MS = 30 * 60 * 1000; // 30 דקות
export const authMiddleware = async (
  req: Request & { user?: JwtPayload },
  res: Response,
  next: NextFunction
) => {
  const accessToken = req.cookies?.accessToken;
  const refreshToken = req.cookies?.refreshToken;
  const lastActivity = req.cookies?.lastActivity;
  const now = Date.now();
  try {
    if (accessToken) {
      const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!) as JwtPayload;
      req.user = decoded;
      // מעדכן פעילות אחרונה
      res.cookie('lastActivity', now.toString(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });
      return next();
    }
    if (refreshToken) {
      const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_SECRET!) as JwtPayload;
      // בדיקת זמן חוסר פעילות
      if (!lastActivity || now - parseInt(lastActivity) > MAX_INACTIVITY_MS) {
        return res.status(401).json({ message: "Session expired due to inactivity" });
      }
      // חידוש טוקן
      const newAccessToken = jwt.sign(
        { userId: decodedRefresh.userId },
        process.env.JWT_SECRET!,
        { expiresIn: '15m' }
      );
      res.cookie('accessToken', newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 15 * 60 * 1000,
      });
      res.cookie('lastActivity', now.toString(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });
      req.user = decodedRefresh;
      console.log(`:repeat: Access token refreshed for user: ${decodedRefresh.userId}`);
      return next();
    }
    return res.status(401).json({ message: "Missing token" });
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};