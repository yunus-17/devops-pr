# 🚀 QUICK START GUIDE

## Step 1: Prerequisites Check

```bash
# Check Docker installation
docker --version

# Check Docker Compose
docker-compose --version

# Verify Docker is running
docker ps
```

## Step 2: Navigate to Project

```bash
cd d:\devops_pr
```

## Step 3: Start Application (One Command!)

```bash
docker-compose up -d
```

## Step 4: Wait for Services to Start

```bash
# Monitor status
docker-compose ps

# Expected output: All services should show "Up"
# Frontend: nginx:alpine (port 3000)
# Backend: node:18-alpine (port 5000)
# Database: mysql:8.0 (port 3306)
```

## Step 5: Access Application

### Frontend (Interactive UI)
```
http://localhost:3000
```

### Backend API
```
http://localhost:5000
http://localhost:5000/users      (View database users)
http://localhost:5000/health     (Health check)
```

## Useful Commands

```bash
# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Stop services
docker-compose stop

# Start services again
docker-compose start

# Full shutdown (keep data)
docker-compose down

# Complete reset (delete all data)
docker-compose down -v

# Rebuild images
docker-compose up -d --build

# Execute command in container
docker-compose exec backend npm start
docker-compose exec db mysql -uroot -prootpassword testdb
```

## Testing API Endpoints

### Using curl (Windows PowerShell)

```powershell
# Test backend health
curl.exe http://localhost:5000/health

# Test root endpoint
curl.exe http://localhost:5000/

# Get users
curl.exe http://localhost:5000/users

# Format JSON output
curl.exe http://localhost:5000/users | ConvertFrom-Json
```

### Using Invoke-WebRequest (PowerShell)

```powershell
# Get users with formatted output
Invoke-WebRequest -Uri "http://localhost:5000/users" | ConvertFrom-Json | ConvertTo-Json
```

## Troubleshooting

### Services won't start
```bash
# Check Docker is running
docker ps

# Review logs
docker-compose logs

# Rebuild everything
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

### Port already in use
```bash
# Check port usage (Windows)
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :3306

# Change port in docker-compose.yml if needed
```

### Database connection error
```bash
# Check database is running
docker-compose exec db mysqladmin -uroot -prootpassword ping

# View database logs
docker-compose logs db

# Verify environment variables
docker-compose exec backend env | grep DB_
```

## Expected Output

### Healthy System
```
NAME               STATUS           PORTS
app-frontend       Up (healthy)     0.0.0.0:3000->80/tcp
app-backend        Up (healthy)     0.0.0.0:5000->5000/tcp
app-database       Up (healthy)     0.0.0.0:3306->3306/tcp
```

### Frontend Response (Browser)
```
✓ Frontend Running
✓ Backend Connected
✓ Database Users loaded
```

### Backend Response (HTTP)
```json
{
  "status": "success",
  "data": [
    {"id": 1, "name": "Alice Johnson"},
    {"id": 2, "name": "Bob Smith"},
    {"id": 3, "name": "Charlie Brown"},
    {"id": 4, "name": "Diana Prince"},
    {"id": 5, "name": "Eve Wilson"}
  ],
  "count": 5
}
```

## Full Documentation

For detailed information, see README.md

---

**You're all set! 🎉**
