import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { authMiddleware } from './middlewares/authMiddleware';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import healthRoutes from './routes/health';
import menuActionsRoutes from './routes/menuActions.router';
import shareLinkRoutes from './routes/share-link.routes';
import user_eventsRoutes from './routes/user_event.router';
import usersRoutes from './routes/users.router';

import passwordRouter from './routes/password.router';
import userActivityRoutes from './routes/user_activity.router';

import notificationroutes from './routes/notification.routes';

const app = express();

app.use(cookieParser());

const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json({ limit: '5mb' })); 
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(cookieParser());

// Routes
app.use('/api/password', passwordRouter);

app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/user-activity', userActivityRoutes);

app.use('/api/notification', notificationroutes);



app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
// app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);


app.use(cookieParser()); 

app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(cookieParser());
app.use(authRoutes);



app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // הצגת קבצים סטטיים



// עבור כל בקשה שלא תואמת ל-API routes, החזר את קובץ index.html של ה-React
// app.get('*', (req, res) => {
//   res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups'); // ודאי שהכותרת מוגדרת גם כאן
//   res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
// });
// Routes
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionsRoutes);


// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});