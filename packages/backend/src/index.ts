import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import { WebSocketServer, WebSocket } from 'ws';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import authRoutes from './routes/auth.router';
import dietaryRestrictionRoutes from './routes/dietaryRestriction.routes';
import emailRoutes from './routes/email.router';
import eventsRoutes from './routes/events.router';
import { authMiddleware } from './middlewares/authMiddleware';
import menuActionRoutes from './routes/menuActions.router';
import healthRoutes from './routes/health';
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

app.use('/api/user_events', user_eventsRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionRoutes);
app.use(authRoutes);


app.use('/api/users', usersRoutes);
console.log(":jigsaw: Users route loaded"); 
app.use("/api/dietary-restrictions", dietaryRestrictionRoutes);

// Routes
console.log("🧩 Users route loaded"); // ← אחרי app.use('/api/users', ...)

// Routes
app.use('/api/menu-actions',authMiddleware, menuActionRoutes);
app.use('/api/share-link', shareLinkRoutes);


const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('לקוח התחבר ל־WebSocket');

  ws.on('message', (msg) => {
    console.log('התקבל:', msg.toString());
    ws.send('השרת קיבל את ההודעה!');
  });
});



// Start server
app.listen(PORT, () => {
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1");
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
});

