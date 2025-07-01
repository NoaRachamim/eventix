import dotenv from 'dotenv';

// Load environment variables
dotenv.config();
<<<<<<< HEAD
=======

import express from 'express';
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
import cors from 'cors';
import express from 'express';
import healthRoutes from './routes/health';
<<<<<<< HEAD
import user_eventsRoutes from './routes/user_event.router'
import emailRoutes from './routes/email.router'
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import eventsRoutes from './routes/events.router';
import menuActionsRoutes from './routes/menuActions.router';
import usersRoutes from './routes/users.router';


=======
import eventsRoutes from './routes/events.router';
import user_eventsRoutes from './routes/user_event.router'
import emailRoutes from './routes/email.router'
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(cookieParser()); 
app.use(authRoutes);
app.use('/api/users', usersRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)

// Routes
app.use('/api/menu-actions', menuActionsRoutes);
// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});
