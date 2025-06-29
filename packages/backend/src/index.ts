import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';
<<<<<<< HEAD
import eventsRoutes from './routes/events.router';
import userRoutse from './routes/user.router';
=======
>>>>>>> team2

import authRoutes from './routes/auth.router';
import cookieParser from 'cookie-parser';
import dietaryRestrictionsRouter from './routes/dietaryRestrictions.router';

import eventsRoutes from './routes/events.router';
import usersRoutes from './routes/users.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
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
<<<<<<< HEAD
app.use('/api/user', userRoutse)
=======
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionsRouter);
app.use(cookieParser()); 
app.use(authRoutes);
app.use('/api/users', usersRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)


app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);
>>>>>>> team2

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

});
