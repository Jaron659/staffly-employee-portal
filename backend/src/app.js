const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security headers
app.use(helmet());

// Restrict CORS strictly to configured CLIENT_URL
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Body parser with tight payload limit
app.use(express.json({ limit: '10kb' }));

// Rate limiter applied to authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication requests from this IP. Please try again later.',
  },
});

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Staffly API is running',
  });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/employees', employeeRoutes);

// Handle unknown API routes
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Requested endpoint not found',
  });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
