import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import voucherRoutes from './routes/voucherRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

dotenv.config();

const app = express();

/* =====================================================
   CORS CONFIGURATION
===================================================== */

app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'https://dj-pizzaria.onrender.com',
    'http://127.0.0.1:49591',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174'
  ],
  credentials: true
}));

app.options('*', cors());

/* =====================================================
   BODY PARSER
   IMPORTANT: Stripe webhook must use raw body
===================================================== */

// Stripe webhook route must come BEFORE express.json()
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));

// Normal JSON parsing for all other routes
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

/* =====================================================
   DATABASE CONNECTION
===================================================== */

mongoose.connect(
  process.env.MONGODB_URI || 'mongodb+srv://priyanshic14_db_user:aEjLUVy2L3rwrWqb@cluster01.6ohgxlj.mongodb.net/Dj-Pizza?retryWrites=true&w=majority'
)
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => {
  console.error('❌ MongoDB Connection Error:', err.message);
  process.exit(1);
});

/* =====================================================
   ROUTES
===================================================== */

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/vouchers', voucherRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Backend is running ✅',
    timestamp: new Date()
  });
});

/* =====================================================
   404 HANDLER
===================================================== */

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl
  });
});

/* =====================================================
   GLOBAL ERROR HANDLER
===================================================== */

app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

/* =====================================================
   START SERVER (WITH PORT SAFETY)
===================================================== */

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}`);
  console.log(
    `🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`
  );
});

// Handle port already in use error
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use.`);
    console.log('👉 Try killing the port or change PORT in .env');
  } else {
    console.error(err);
  }
});