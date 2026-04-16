# ============================================================
# Frontend Dockerfile - Nginx Alpine
# ============================================================
# Serves static HTML files using lightweight Nginx web server
# Nginx Alpine image provides minimal footprint for static content
# ============================================================

FROM nginx:alpine

# Remove default nginx configuration
RUN rm -rf /etc/nginx/conf.d/*

# Copy custom nginx configuration
# This configuration sets up the web server to serve static files
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy frontend static files into nginx html directory
# These files will be served to clients
COPY index.html /usr/share/nginx/html/

# Expose port 80 for HTTP traffic
# Port 3000 in docker-compose will map to this port
EXPOSE 80

# Health check for the nginx container
# Verifies that the web server is responding to requests
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/health || exit 1

# Start nginx in foreground for proper Docker signal handling
CMD ["nginx", "-g", "daemon off;"]
