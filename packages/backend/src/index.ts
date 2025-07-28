// import dotenv from 'dotenv';
// import cookieParser from 'cookie-parser';
// import cors from 'cors';
// import express from 'express';
// import path from 'path';
// import { setupReminderCronJob } from './cron-jobs/reminder.cron';
// import { authMiddleware } from './middlewares/authMiddleware';
// import authRoutes from './routes/auth.router';
// import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
// import emailRoutes from './routes/email.router';
// import eventsRoutes from './routes/events.router';
// import healthRoutes from './routes/health';
// import user_eventsRoutes from './routes/user_event.router';
// import shareLinkRoutes from './routes/share-link.routes';
// import analystRoter from './routes/analyst.router';
// import menuActionRoutes from './routes/menuActions.router';
// import notificationroutes from './routes/notification.routes';
// import accountRouter from './routes/accounts.router'
// import shabbatRoutes from './routes/shabbat.router';
// import { menuActionsController } from './controllers/menuActions.controller';
// import accountsRouter from './routes/accounts.router';
// import connecctionLocationsRouter from './routes/connectionLocations.router';
// import userActivityRoutes from './routes/user_activity.router';
// import usersRoutes from './routes/users.router';
// import './services/socket.service';
// import statisticsRoutes from './routes/plans.routes';
// import mealTrainRouter from './routes/meal_train.router';
// import analyticsRoutes from './routes/analytics.router';

// dotenv.config();
// setupReminderCronJob();




// const app = express();
// const PORT = process.env.PORT || 3001;
// const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// // ✅ Middleware (הגדרות לפי סדר חשוב!)
// app.use(cors({
//   origin: CORS_ORIGIN,
//   credentials: true,
// }));
// app.use(express.json());
// app.use(cookieParser());


// // Routes
// app.use('/api/health', healthRoutes);
// app.use('/api/events', eventsRoutes);
// app.use('/api/auth', authRoutes); 
// app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
// app.use('/api/users', usersRoutes);
// app.use('/api/user-activity', userActivityRoutes);
// app.use('/api/notification', notificationroutes);
// app.use('/api', analystRoter);
// app.use('/api/analytics',analyticsRoutes);


// app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
// app.use('/api/statistics',authMiddleware, statisticsRoutes);
// app.use('/api/meal_train', mealTrainRouter);

// app.use('/api/user_events', user_eventsRoutes);
// app.use('/api/email', emailRoutes);
// app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
// app.use(authRoutes);
// app.use('/api/accounts', accountRouter);


// app.use('/api/user-activity', userActivityRoutes);
// app.use('/api/notification', notificationroutes);


// app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // הצגת קבצים סטטיים


// console.log(":jigsaw: Users route loaded"); 

// // Routes
// console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)

// // Routes
// app.use('/api/share-link', shareLinkRoutes);
// app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
// app.use('/api/shabbat', shabbatRoutes);
// app.use(cookieParser());
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// app.use('/api/locations',accountsRouter);

// app.use('/api/connectionLocations',connecctionLocationsRouter);


// // עבור כל בקשה שלא תואמת ל-API routes, החזר את קובץ index.html של ה-React
// // app.get('*', (req, res) => {
// //   res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups'); // ודאי שהכותרת מוגדרת גם כאן
// //   res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
// // });
// // Routes




// // Start server
// app.listen(PORT, () => {
//     console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
//   console.log(`:rocket: Server running on port ${PORT}`);
//   console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
//   console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
// });
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { setupReminderCronJob } from './cron-jobs/reminder.cron';
import { authMiddleware } from './middlewares/authMiddleware';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import healthRoutes from './routes/health';
import user_eventsRoutes from './routes/user_event.router';
import shareLinkRoutes from './routes/share-link.routes';
import analystRoter from './routes/analyst.router';
import menuActionRoutes from './routes/menuActions.router';
import notificationroutes from './routes/notification.routes';
import accountRouter from './routes/accounts.router'
import shabbatRoutes from './routes/shabbat.router';
import { menuActionsController } from './controllers/menuActions.controller';
import accountsRouter from './routes/accounts.router';
import connecctionLocationsRouter from './routes/connectionLocations.router';
import userActivityRoutes from './routes/user_activity.router';
import usersRoutes from './routes/users.router';
import './services/socket.service';
import statisticsRoutes from './routes/plans.routes';
// import MealTrainRouter from './routes/meal_train.route';/////////////
import mealTrainRoutes from './routes/meal_train.route';/////////////////////now new
import analyticsRoutes from './routes/analytics.router';
dotenv.config();
setupReminderCronJob();
const app = express();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
// :white_check_mark: Middleware (הגדרות לפי סדר חשוב!)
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
app.use('/api', analystRoter);
app.use('/api/analytics',analyticsRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
app.use('/api/statistics',authMiddleware, statisticsRoutes);
app.use('/api/meal_train', authMiddleware,mealTrainRoutes);
// app.use('/api/meal-train',authMiddleware, mealTrainRouter);
app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(authRoutes);
app.use('/api/accounts', accountRouter);
app.use('/api/user-activity', userActivityRoutes);
app.use('/api/notification', notificationroutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // הצגת קבצים סטטיים
console.log(":jigsaw: Users route loaded");
// Routes
console.log(":jigsaw: Users route loaded"); // ← אחרי app.use('/api/users', ...)
// Routes
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
app.use('/api/shabbat', shabbatRoutes);
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/api/locations',accountsRouter);
app.use('/api/connectionLocations',connecctionLocationsRouter);
// עבור כל בקשה שלא תואמת ל-API routes, החזר את קובץ index.html של ה-React
// app.get('*', (req, res) => {
//   res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups'); // ודאי שהכותרת מוגדרת גם כאן
//   res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
// });
// Routes
// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});