# ⚡ INSTANT SETUP & RUN GUIDE

**Copy and paste these commands to get up and running immediately!**

---

## 🪟 Windows (PowerShell or CMD)

### Prerequisites Check
```powershell
# Check Docker
docker --version
docker-compose --version
docker ps
```

### Navigate & Start
```powershell
# Navigate to project
cd d:\devops_pr

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Access Application
```powershell
# Frontend
start http://localhost:3000

# Backend API
start http://localhost:5000
start http://localhost:5000/users

# Health Check
Invoke-WebRequest -Uri "http://localhost:5000/health"
```

### Test Endpoints
```powershell
# Test health
curl.exe http://localhost:5000/health

# Get users
curl.exe http://localhost:5000/users

# Test frontend
curl.exe http://localhost:3000
```

---

## 🐧 Linux / macOS

### Prerequisites Check
```bash
docker --version
docker-compose --version
docker ps
```

### Navigate & Start
```bash
# Navigate to project
cd ~/devops_pr  # or your project path

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Access Application
```bash
# Frontend
open http://localhost:3000          # macOS
xdg-open http://localhost:3000      # Linux

# Backend API
open http://localhost:5000          # macOS
xdg-open http://localhost:5000      # Linux

# Test with curl
curl http://localhost:5000/users
```

---

## 📊 Management Commands

### View Status & Logs
```bash
# All services status
docker-compose ps

# Specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Last 50 lines with timestamp
docker-compose logs --tail=50 backend
```

### Stop & Start
```bash
# Stop (data persisted)
docker-compose stop

# Start again
docker-compose start

# Restart all
docker-compose restart backend

# Full shutdown (keep data)
docker-compose down

# Full reset (delete everything)
docker-compose down -v
```

### Rebuild & Redeploy
```bash
# Rebuild images
docker-compose build  

# Rebuild without cache
docker-compose build --no-cache

# Rebuild and start
docker-compose up -d --build
```

---

## 🔍 Troubleshooting Commands

### Check Service Health
```bash
# Backend health
curl http://localhost:5000/health
curl http://localhost:5000/

# Frontend accessible
curl http://localhost:3000

# Database connection
docker-compose exec db mysqladmin -uroot -prootpassword ping
```

### View Detailed Logs
```bash
# All logs from all services
docker-compose logs

# Backend logs (real-time)
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend

# Database initialization logs
docker-compose logs db | head -50
```

### Execute Commands in Containers
```bash
# Backend shell
docker-compose exec backend sh

# Database shell
docker-compose exec db bash
docker-compose exec db mysql -uroot -prootpassword testdb

# Frontend shell
docker-compose exec frontend sh
```

### Port & Process Checks
```bash
# Windows - Check port usage
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :3306

# Linux/Mac - Check port usage
lsof -i :3000
lsof -i :5000
lsof -i :3306

# Kill process using port (Linux/Mac)
kill -9 $(lsof -t -i:3000)
```

---

## 💾 Database Operations

### Access MySQL Database
```bash
# Connect to database
docker-compose exec db mysql -uroot -prootpassword testdb

# Inside MySQL shell
mysql> SELECT * FROM users;
mysql> DESCRIBE users;
mysql> SELECT COUNT(*) FROM users;
mysql> EXIT;
```

### Backup Database
```bash
# Dump database
docker-compose exec db mysqldump -uroot -prootpassword testdb > backup.sql

# Check backup
cat backup.sql
```

### Restore Database
```bash
# Restore from backup
docker-compose exec -T db mysql -uroot -prootpassword testdb < backup.sql
```

---

## 🧹 Cleanup Commands

### Remove Stopped Containers
```bash
docker container prune -f
```

### Remove Unused Images
```bash
docker image prune -a
```

### Remove Unused Volumes
```bash
docker volume prune -f
```

### Complete System Cleanup
```bash
# WARNING: This removes everything!
docker system prune -a --volumes
```

---

## 📝 API Testing Samples

### Using curl
```bash
# Get backend status
curl http://localhost:5000/

# Get all users
curl http://localhost:5000/users

# Pretty print JSON
curl http://localhost:5000/users | python -m json.tool

# With headers
curl -v http://localhost:5000/users

# Save response to file
curl http://localhost:5000/users > users.json
```

### Using PowerShell
```powershell
# Get users
$response = Invoke-WebRequest -Uri "http://localhost:5000/users"
$response.Content | ConvertFrom-Json

# Pretty print
Invoke-WebRequest -Uri "http://localhost:5000/users" | `
  Select-Object -ExpandProperty Content | `
  ConvertFrom-Json | `
  ConvertTo-Json
```

### Using Python
```python
import requests
import json

# Get users
response = requests.get('http://localhost:5000/users')
users = response.json()
print(json.dumps(users, indent=2))

# Backend health
health = requests.get('http://localhost:5000/health').json()
print(health)
```

---

## 📈 Monitoring & Debug

### Real-time Docker Stats
```bash
# Resource usage
docker stats

# Watch specific container
docker stats app-backend

# Watch system resources
watch docker stats
```

### Inspect Containers
```bash
# Detailed container info
docker inspect app-backend

# Get container IP
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' app-backend

# View environment variables
docker inspect -f '{{json .Config.Env}}' app-backend | python -m json.tool
```

### Network Inspection
```bash
# List networks
docker network ls

# Inspect app network
docker network inspect devops-app_app-network

# Check service connectivity
docker-compose exec backend ping db
docker-compose exec frontend ping backend
```

---

## 🔄 CI/CD Pipeline Testing

### Local Jenkins Simulation
```bash
# Run all pipeline stages locally
docker-compose config  # Validate
docker-compose build   # Build images
docker-compose down    # Cleanup old
docker-compose up -d   # Deploy
docker-compose logs    # Verify
```

### Jenkins on Docker
```bash
# Run Jenkins in Docker
docker run -d -p 8080:8080 jenkins/jenkins:latest

# Access at http://localhost:8080
```

---

## 📋 Configuration Reference

### Current Configuration
```bash
# Show current env file
cat .env

# Show docker-compose config
docker-compose config

# Show running services
docker-compose ps
```

### Modify Configuration
```bash
# Edit environment variables
# Edit .env file with your editor

# Apply changes (restart services)
docker-compose restart backend
```

---

## ✅ COMPLETE ONE-LINER COMMANDS

### Full Fresh Start (Windows)
```powershell
cd d:\devops_pr; docker-compose down -v; docker-compose up -d; Start-Sleep 5; docker-compose ps; Start-Sleep 10; Invoke-WebRequest -Uri "http://localhost:3000"; Invoke-WebRequest -Uri "http://localhost:5000/users" | ConvertFrom-Json
```

### Full Fresh Start (Linux/Mac)
```bash
cd ~/devops_pr && docker-compose down -v && docker-compose up -d && sleep 5 && docker-compose ps && sleep 10 && curl -s http://localhost:5000/users | python -m json.tool
```

---

## 🎯 Quick Reference Checklist

- [ ] Docker is installed: `docker --version`
- [ ] Docker Compose is installed: `docker-compose --version`
- [ ] Navigated to project: `cd d:\devops_pr`
- [ ] Started services: `docker-compose up -d`
- [ ] All services running: `docker-compose ps` (all showing UP)
- [ ] Frontend accessible: http://localhost:3000
- [ ] Backend accessible: http://localhost:5000
- [ ] Users visible: http://localhost:5000/users
- [ ] Logs checked: `docker-compose logs`
- [ ] Database connected: `docker-compose exec db mysql -uroot -prootpassword testdb`

---

## 📞 Quick Help

**Problem? Try this:**

```bash
# Check if containers are running
docker-compose ps

# View all logs
docker-compose logs

# Check specific service
docker-compose logs backend

# Verify ports are open
# Windows: netstat -ano | findstr :5000
# Linux: lsof -i :5000

# Restart everything
docker-compose restart

# Complete reset
docker-compose down -v && docker-compose up -d
```

---

**Ready to go! 🚀**

Start with: `docker-compose up -d`
Then visit: `http://localhost:3000`
