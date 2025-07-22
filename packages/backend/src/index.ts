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
<<<<<<< HEAD
import userEventsRoutes from './routes/user_event.router';
import mealTrainRouter from './routes/meal_train.router';
import menuActionsRoutes from './routes/menuActions.router';
import notificationRoutes from './routes/notification.routes';
import userActivityRoutes from './routes/user_activity.router';
import usersRoutes from './routes/users.router';
import shabbatRoutes from './routes/shabbat.router';
import accountsRouter from './routes/accounts.router';
import connectionLocationsRouter from './routes/connectionLocations.router';
import shareLinkRoutes from './routes/share-link.routes';

=======
import menuActionRoutes from './routes/menuActions.router';
import notificationroutes from './routes/notification.routes';
import shabbatRoutes from './routes/shabbat.router';
import { menuActionsController } from './controllers/menuActions.controller';
import accountsRouter from './routes/accounts.router';
import connecctionLocationsRouter from './routes/connectionLocations.router';
import shareLinkRoutes from './routes/share-link.routes';
import userActivityRoutes from './routes/user_activity.router';
import user_eventsRoutes from './routes/user_event.router';
import usersRoutes from './routes/users.router';
>>>>>>> 9ec98c09aca16f897c343482b5a0d1302d4b6ed8
import './services/socket.service';

// הגדרת משתנים
import statisticsRoutes from './routes/plans.routes';
import mealTrainRouter from './routes/meal_train.router';

dotenv.config();
setupReminderCronJob();

const app = express();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// ✅ Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/user-activity', userActivityRoutes);
app.use('/api/notification', notificationRoutes);


app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
app.use('/api/statistics',authMiddleware, statisticsRoutes);
app.use('/api/meal_train', mealTrainRouter);
app.use('/api/user_events', userEventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/share-link', shareLinkRoutes);
<<<<<<< HEAD
=======
app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
>>>>>>> 9ec98c09aca16f897c343482b5a0d1302d4b6ed8
app.use('/api/shabbat', shabbatRoutes);
app.use('/api/locations', accountsRouter);
app.use('/api/connectionLocations', connectionLocationsRouter);

// קבצים סטטיים
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Logs
console.log(':jigsaw: Users route loaded');
console.log('🧩 Users route loaded');

// ✅ Start server
app.listen(PORT, () => {
  console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!');
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});
