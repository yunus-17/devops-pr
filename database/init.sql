-- ============================================================
-- Database Initialization Script
-- ============================================================
-- This script is automatically executed when the MySQL container starts
-- It creates the database, table, and inserts sample data
-- ============================================================

-- ============================================================
-- Create Database if it doesn't exist
-- ============================================================
CREATE DATABASE IF NOT EXISTS testdb;
USE testdb;

-- ============================================================
-- Create Users Table
-- ============================================================
-- Table structure for storing user information
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- Insert Sample User Data
-- ============================================================
-- These records will be displayed by the frontend
-- Insert statement uses INSERT IGNORE to prevent duplicates on restarts

INSERT IGNORE INTO users (id, name) VALUES
(1, 'Alice Johnson'),
(2, 'Bob Smith'),
(3, 'Charlie Brown'),
(4, 'Diana Prince'),
(5, 'Eve Wilson');

-- ============================================================
-- Verification Query
-- ============================================================
-- Run this to verify the table creation and data insertion
SELECT * FROM users;
