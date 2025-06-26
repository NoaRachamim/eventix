import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';

import authRoutes from './routes/auth.router';
import cookieParser from 'cookie-parser';
import dietaryRestrictionsRouter from './routes/dietaryRestrictions.router';

import eventsRoutes from './routes/events.router';
import usersRoutes from './routes/users.router';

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

//הוספתי בגלל השגיאה coop
// app.use((req, res, next) => {
//   // מאפשר גישה מוגבלת או חסומה על ידי COOP.
//   // 'same-origin-allow-popups' היא המדיניות המומלצת ע"י גוגל עבור תרחישים כאלה.
//   // אם עדיין יש בעיות, ניתן לנסות 'unsafe-none' אך זה פוגע באבטחה.
//   res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
//   next();
// });

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dietary-restrictions', dietaryRestrictionsRouter);
app.use(cookieParser()); 
app.use(authRoutes);
app.use('/api/users', usersRoutes);

// עבור כל בקשה שלא תואמת ל-API routes, החזר את קובץ index.html של ה-React
app.get('*', (req, res) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups'); // ודאי שהכותרת מוגדרת גם כאן
  res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

});
