import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';

import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import healthRoutes from './routes/health';
import menuActionsRoutes from './routes/menuActions.router';
import user_eventsRoutes from './routes/user_event.router';
import shareLinkRoutes from './routes/share-link.routes';
import usersRoutes from './routes/users.router';

import { authMiddleware } from './middlewares/authMiddleware';
import shabbatRoutes from './routes/shabbat.router';


const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// ✅ Middleware (הגדרות לפי סדר חשוב!)
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));




// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionsRoutes);
<<<<<<< HEAD
app.use('/uploads',express.static(path.join(__dirname,'uploads')))
=======
app.use('/api/shabbat', shabbatRoutes);
>>>>>>> 425ac6fe4d80e7a25c3eba1923c95bacff4ce2cf


// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});