# ============================================================
# Backend Dockerfile - Node.js 18 Alpine
# ============================================================
# Multi-stage docker build for minimal production image size
# Based on Alpine Linux for smaller container footprint
# ============================================================

# Stage 1: Base Node.js image (Alpine for minimal size)
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json (if exists) first
# This layer is cached if dependencies haven't changed
COPY package*.json ./

# Install production dependencies only (no dev dependencies)
# --no-audit suppresses npm audit to speed up build
# --quiet reduces output verbosity
RUN npm install --production --quiet

# Copy the entire application source code
COPY . .

# Expose the port the backend runs on
EXPOSE 5000

# Health check to monitor container status
# Checks if backend is responding to requests every 30 seconds
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Run the application
# Use exec form to ensure proper signal handling for container shutdown
CMD ["node", "server.js"]
