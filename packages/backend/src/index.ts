import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';

import { authMiddleware } from './middlewares/authMiddleware';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import healthRoutes from './routes/health';
import menuActionsRoutes from './routes/menuActions.router';
import user_eventsRoutes from './routes/user_event.router';
import shareLinkRoutes from './routes/share-link.routes';
import usersRoutes from './routes/users.router';

const app = express();

const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN

// Middleware בסיסיים
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// ✅ ראוטים ציבוריים בלבד
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/share-link', shareLinkRoutes);

// ✅ Middleware אימות לכל מה שבא אחריו
app.use(authMiddleware);

// ✅ ראוטים מוגנים
app.use('/api/users', usersRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use('/api/menu-actions', menuActionsRoutes);

// Start server
app.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
  console.log(`🌍 CORS enabled for: ${CORS_ORIGIN}`);
});
