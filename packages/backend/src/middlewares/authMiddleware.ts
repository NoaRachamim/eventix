import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
//Defines what the information contained within the token looks like
interface JwtPayload {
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
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;
    const lastActivity = req.cookies?.lastActivity;
    const now = Date.now();
    console.log(":closed_lock_with_key: Auth Middleware triggered");
    console.log(":package: Cookies received:", {
        accessToken: !!accessToken,
        refreshToken: !!refreshToken,
        lastActivity,
    });
    try {
        if (accessToken) {
            console.log(":white_check_mark: Access token found - verifying...");
            const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!) as JwtPayload;
            //Put the information that came from the JWT on the req object.
            req.user = decoded;
            res.cookie('lastActivity', now.toString(), {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
            });
            console.log(`:bust_in_silhouette: Access token valid - userId: ${decoded.userId}`);
            return next();
        }
        if (refreshToken) {
            console.log(":arrows_counterclockwise: No access token - checking refresh token...");
            const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_SECRET!) as JwtPayload;
            if (!lastActivity) {
                console.log(":hourglass_flowing_sand: Missing lastActivity - session expired");
                return res.status(401).json({ message: "Session expired due to inactivity" });
            }
            const inactivityDuration = now - parseInt(lastActivity);
            if (inactivityDuration > MAX_INACTIVITY_MS) {
                console.log(`:stopwatch: Inactivity of ${inactivityDuration / 1000}s - session expired`);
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
                sameSite: 'lax',
                maxAge: 15 * 60 * 1000,
            });
            res.cookie('lastActivity', now.toString(), {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
            });
            //Put the information that came from the JWT on the req object.
            req.user = decodedRefresh;
            console.log(`:repeat: Access token refreshed - userId: ${decodedRefresh.userId}`);
            return next();
        }
        console.log(":x: No valid tokens provided - access denied");
        return res.status(401).json({ message: "Missing token" });
    } catch (err) {
        console.log(":no_entry_sign: Token verification failed:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};