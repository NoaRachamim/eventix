import dotenv from 'dotenv';
// Load environment variables
dotenv.config();
import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';
import eventsRoutes from './routes/events.router';
import menuActionsRoutes from './routes/menuActions.router';
import usersRoutes from './routes/users.router';
import { menuActionsController } from './controllers/menuActions.controller';
const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());
// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/menu-actions', menuActionsRoutes);
app.use('/api/users', usersRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});