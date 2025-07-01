import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  userId: string;
  email?: string;
}

export const  authMiddleware = (
  req: Request & { user?: JwtPayload },
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.token; 
  console.log('Cookies:', req.cookies);

    // if (!token) {
    //   return res.status(401).json({ message: "Missing token" });
    // }

    // const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    // req.user = decoded;
    // console.log(`User authenticated: ${decoded.email}`);
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
