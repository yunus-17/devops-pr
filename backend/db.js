// ============================================================
// Database Configuration and Connection Pool
// ============================================================
// This module handles all database connections and pool management
// Uses mysql2/promise for async/await support
// ============================================================

const mysql = require('mysql2/promise');

// Database connection pool configuration
// Using environment variables for secure credential management
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db', // Service name in docker-compose
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'testdb',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10, // Maximum number of connections in pool
  queueLimit: 0, // Unlimited queue
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 0
});

/**
 * Execute database queries using connection pool
 * Supports both simple queries and prepared statements
 * 
 * @param {string} sql - SQL query string
 * @param {array} params - Query parameters for prepared statement (optional)
 * @returns {Promise} - Result of the query execution
 * 
 * Example usage:
 *   const [users] = await db.execute('SELECT * FROM users');
 *   const [user] = await db.execute('SELECT * FROM users WHERE id = ?', [1]);
 */
async function executeQuery(sql, params = []) {
  try {
    const connection = await pool.getConnection();
    try {
      const result = await connection.execute(sql, params);
      return result;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Database Query Error:', error.message);
    console.error('SQL:', sql);
    throw error;
  }
}

/**
 * Test database connection
 * Used during startup to verify connectivity
 */
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✓ Database connection successful');
    connection.release();
    return true;
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
    return false;
  }
}

// Test connection on startup
testConnection().catch((error) => {
  console.error('Failed to establish database connection:', error);
  process.exit(1);
});

module.exports = {
  execute: executeQuery,
  pool,
  testConnection
};
