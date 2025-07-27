import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
//Defines what the information contained within the token looks like
export interface JwtPayload {
    userId: string;
    email?: string;
    role?: string; // Optional, can be used for role-based access control
}
//Sets the maximum time without activity: 30 minutes.
const MAX_INACTIVITY_MS = 30 * 60 * 1000;
export const authMiddleware = async (
    req: Request & { user?: JwtPayload },
    res: Response,
    next: NextFunction
) => {
  // try {
  //   const token = req.cookies?.token; 
  // console.log('Cookies:', req.cookies);

  //   // if (!token) {
  //   //   return res.status(401).json({ message: "Missing token" });
  //   // }

  //   // const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
  //   // req.user = decoded;
  //   // console.log(`User authenticated: ${decoded.email}`);
  //   next();
  // } catch (error) {
  //   return res.status(403).json({ message: "Invalid or expired token" });
  // }
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;
    const lastActivity = req.cookies?.lastActivity;
    const now = Date.now();


    console.log("🔐 Auth Middleware triggered");
    console.log("📦 Cookies received:", {
        accessToken: !!accessToken,
        refreshToken: !!refreshToken,
        lastActivity,
    });

    try {
        if (accessToken) {
            console.log("✅ Access token found - verifying...");
            const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!) as JwtPayload;
            //Put the information that came from the JWT on the req object.
            req.user = decoded;

            res.cookie('lastActivity', now.toString(), {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
            });
            console.log(`👤 Access token valid - userId: ${decoded.userId}`);
            return next();
        }

        if (refreshToken) {
            console.log("🔄 No access token - checking refresh token...");
            const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_SECRET!) as JwtPayload;

            if (!lastActivity) {
                console.log("⏳ Missing lastActivity - session expired");
                return res.status(401).json({ message: "Session expired due to inactivity" });
            }

            const inactivityDuration = now - parseInt(lastActivity);
            if (inactivityDuration > MAX_INACTIVITY_MS) {
                console.log(`⏱️ Inactivity of ${inactivityDuration / 1000}s - session expired`);
                return res.status(401).json({ message: "Session expired due to inactivity" });
            }

            const newAccessToken = jwt.sign(
                { userId: decodedRefresh.userId },
                process.env.JWT_SECRET!,
                { expiresIn: '15m' }
            );
            res.cookie('accessToken', newAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                // sameSite: 'lax',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
                maxAge: 15 * 60 * 1000,
            });
            res.cookie('lastActivity', now.toString(), {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                // sameSite: 'lax',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            });

            //Put the information that came from the JWT on the req object.
            req.user = decodedRefresh;
            console.log(`🔁 Access token refreshed - userId: ${decodedRefresh.userId}`);
            return next();
        }
        console.log("❌ No valid tokens provided - access denied");
        return res.status(401).json({ message: "Missing token" });

    } catch (err) {
        console.log("🚫 Token verification failed:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};
