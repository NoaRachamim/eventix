import dotenv from 'dotenv';
dotenv.config();

import { WebSocketServer, WebSocket } from 'ws';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { authMiddleware } from './middlewares/authMiddleware';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import menuActionRoutes from './routes/menuActions.router';
import healthRoutes from './routes/health';
import user_eventsRoutes from './routes/user_event.router';
import mealTrainRouter from './routes/meal_train.router';
import menuActionsRoutes from './routes/menuActions.router';
import shareLinkRoutes from './routes/share-link.routes';

import notificationroutes from './routes/notification.routes';
import { setupReminderCronJob } from './cron-jobs/reminder.cron';
setupReminderCronJob();
import userActivityRoutes from './routes/user_activity.router';
import usersRoutes from './routes/users.router';
 import  meal_trainRouter  from "./routes/meal_train.router";
 

import shabbatRoutes from './routes/shabbat.router';
import './services/socket.service'; 
import { menuActionsController } from './controllers/menuActions.controller';




const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// ✅ Middleware (הגדרות לפי סדר חשוב!)
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());


// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/user-activity', userActivityRoutes);

app.use('/api/notification', notificationroutes);


app.use('/api/menu-actions',authMiddleware, menuActionRoutes);

app.use('/api/meal_train', mealTrainRouter);

app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(authRoutes);

app.use('/api/user-activity', userActivityRoutes);
app.use('/api/notification', notificationroutes);


app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // הצגת קבצים סטטיים


app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); 

// Routes
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)

// Routes
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionsRoutes);
app.use('/api/shabbat', shabbatRoutes);
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));




// עבור כל בקשה שלא תואמת ל-API routes, החזר את קובץ index.html של ה-React
// app.get('*', (req, res) => {
//   res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups'); // ודאי שהכותרת מוגדרת גם כאן
//   res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
// });
// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
 app.use('/api/meal_train', meal_trainRouter);
  app.use('/api/meal_train_dates', meal_trainRouter);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionsRoutes);
app.use('/uploads',express.static(path.join(__dirname,'uploads')))


// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});