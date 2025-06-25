import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';


// Load environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';
import eventsRoutes from './routes/events.router';
import tokenRoutes from './routes/token.routes';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from "./routes/dietaryRestriction.routes";
import userRoutes from "./routes/user.router";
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
app.use('/api/auth', authRoutes); 
app.use('/api/users', userRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)

app.use('/api', tokenRoutes);

app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

});
