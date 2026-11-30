const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const inquiriesRouter = require('./routes/inquiries');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middlewares
app.use(cors({
  origin: '*', // Allows requests from local Vite dev or deployed domain
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
}));

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path} -> ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'KINETIX Systems API',
    uptime: process.uptime(),
  });
});

// API Routes
app.use('/api/inquiries', inquiriesRouter);

// Catch-all for undefined /api routes
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found' });
});

// Serve static client assets in production if dist directory exists
const clientDistPath = path.join(__dirname, '..', '..', 'client', 'dist');

if (fs.existsSync(clientDistPath)) {
  console.log(`[Production] Serving static files from ${clientDistPath}`);
  app.use(express.static(clientDistPath));

  // Catch-all route to support client-side routing
  app.use((req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error occurred.'
  });
});

// Start listening
const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 KINETIX Systems API Server Running`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`⏱️ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`=========================================`);
});

module.exports = { app, server };
