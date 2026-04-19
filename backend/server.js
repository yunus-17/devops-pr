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
 * Add New User Route
 * Creates a new user in the database
 * Expects JSON: { "name": "User Name" }
 */
app.post('/users', async (req, res) => {
  try {
    const { name } = req.body;

    // Validate input
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid input. Name is required and must be a non-empty string.'
      });
    }

    // Insert user into database
    const [result] = await db.execute(
      'INSERT INTO users (name) VALUES (?)',
      [name.trim()]
    );

    console.log(`✓ User added: ${name} (ID: ${result.insertId})`);

    res.status(201).json({
      status: 'success',
      message: 'User added successfully',
      data: {
        id: result.insertId,
        name: name.trim()
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error adding user:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Failed to add user',
      error: error.message
    });
  }
});

/**
 * Delete User Route
 * Deletes a user by ID
 * URL parameter: id (user ID)
 */
app.delete('/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;

    // Validate input
    if (!userId || isNaN(userId) || parseInt(userId) <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid user ID. Must be a positive number.'
      });
    }

    // Check if user exists
    const [existingUser] = await db.execute(
      'SELECT id, name FROM users WHERE id = ?',
      [userId]
    );

    if (existingUser.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: `User with ID ${userId} not found`
      });
    }

    // Delete user from database
    const [result] = await db.execute(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );

    console.log(`✓ User deleted: ${existingUser[0].name} (ID: ${userId})`);

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully',
      data: {
        id: userId,
        name: existingUser[0].name
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error deleting user:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete user',
      error: error.message
    });
  }
});

/**
 * Status Endpoint
 * Returns backend and database connection status
 */
app.get('/status', async (req, res) => {
  try {
    // Test database connection
    const [result] = await db.execute('SELECT 1');
    const databaseStatus = result ? 'connected' : 'disconnected';

    res.status(200).json({
      backend: 'running',
      database: databaseStatus,
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (error) {
    console.error('Error checking status:', error.message);
    res.status(500).json({
      backend: 'running',
      database: 'disconnected',
      error: error.message,
      timestamp: new Date().toISOString()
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
