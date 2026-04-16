// ============================================================
// Backend API Server - Express.js with MySQL Integration
// ============================================================
// This is the main entry point for the backend service
// It initializes the Express server and sets up API routes
// ============================================================

require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const db = require('./db'); // Import database configuration and connection

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(express.json()); // Parse incoming JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data

// Enable CORS for frontend communication
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// ============================================================
// ROUTES
// ============================================================

/**
 * Health Check Route
 * Returns a simple "Backend Running" message
 * Used to verify the backend service is operational
 */
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Backend Running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Get All Users Route
 * Fetches all users from the MySQL database
 * Returns array of users or error message
 */
app.get('/users', async (req, res) => {
  try {
    // Execute query to fetch all users from database
    const [users] = await db.execute('SELECT id, name FROM users');
    
    res.status(200).json({
      status: 'success',
      data: users,
      count: users.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    // Error handling with detailed logging
    console.error('Error fetching users:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch users',
      error: error.message
    });
  }
});

/**
 * Health Check Endpoint for Docker/Kubernetes
 * Returns service health status
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'backend-api'
  });
});

// ============================================================
// ERROR HANDLING
// ============================================================

/**
 * 404 Not Found handler
 * Catches all requests that don't match any defined route
 */
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.path,
    method: req.method
  });
});

/**
 * Global Error Handler
 * Catches and processes errors from all routes and middleware
 */
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// ============================================================
// SERVER INITIALIZATION
// ============================================================

/**
 * Start the Express server
 * Listen on the specified port
 */
const server = app.listen(PORT, () => {
  console.log(`✓ Backend server is running on http://localhost:${PORT}`);
  console.log(`✓ Database: ${process.env.DB_NAME}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = app;
