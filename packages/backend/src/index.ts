import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import cors from 'cors';
import express from 'express';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import menuActionRoutes from './routes/menuActions.router';
import { authMiddleware } from './middlewares/authMiddleware';
import cookieParser from 'cookie-parser';
import healthRoutes from './routes/health';
import menuActionsRoutes from './routes/menuActions.router';
import user_eventsRoutes from './routes/user_event.router';
import shareLinkRoutes from './routes/share-link.routes';
import usersRoutes from './routes/users.router';
import { menuActionsController } from './controllers/menuActions.controller';


const app = express();

app.use(cookieParser());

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
app.use('/api/menu',authMiddleware, menuActionRoutes);
app.use('/api/menu-actions', menuActionsRoutes);

app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(cookieParser());
app.use(authRoutes);


app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)
app.use('/api/share-link', shareLinkRoutes);
app.use('/api/menu-actions',authMiddleware, menuActionsRoutes);

// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});