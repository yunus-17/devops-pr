# 🚀 Multi-Container Application with Docker & Docker Compose

A complete, production-style multi-container application featuring Node.js (Express) backend, Nginx frontend, and MySQL database, fully orchestrated with Docker Compose and Jenkins CI/CD pipeline.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Services](#services)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Accessing the Application](#accessing-the-application)
- [Docker Compose Commands](#docker-compose-commands)
- [Jenkins Pipeline](#jenkins-pipeline)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [Best Practices](#best-practices)

---

## 🎯 Project Overview

This is a complete, production-ready multi-container application that demonstrates:

✅ **Backend API** - Node.js Express server with MySQL integration  
✅ **Frontend UI** - Interactive HTML with real-time API communication  
✅ **Database** - MySQL with automatic initialization and sample data  
✅ **Containerization** - Docker images for all services  
✅ **Orchestration** - Docker Compose for service management  
✅ **CI/CD Pipeline** - Jenkins automation  
✅ **Networking** - Internal Docker network for service communication  
✅ **Health Checks** - Automatic service monitoring  
✅ **Resource Limits** - CPU and memory constraints  
✅ **Data Persistence** - MySQL volume management

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│         Docker Network (app-network)                 │
├─────────────────────────────────────────────────────┤
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┤
│  │   Frontend   │  │   Backend    │  │   Database   │
│  │ (Nginx:80)   │  │(Express:5000)│  │ (MySQL:3306) │
│  └──────────────┘  └──────────────┘  └──────────────┤
│        ↓                  ↓                    ↓      │
│   Port 3000          Port 5000            Port 3306  │
│   index.html         /health              testdb     │
│   (static)           /                     (users     │
│                      /users                table)     │
│                                                       │
└─────────────────────────────────────────────────────┘
```

---

## 📋 Prerequisites

Before running the application, ensure you have installed:

- **Docker** (version 20.10+)  
  Download: [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)

- **Docker Compose** (version 1.29+)  
  Usually included with Docker Desktop

- **Git** (for cloning and version control)

### Verify Installation

```bash
# Check Docker version
docker --version
# Expected: Docker version 20.10+

# Check Docker Compose version
docker-compose --version
# Expected: Docker Compose version 1.29+

# Check if Docker daemon is running
docker ps
# Should return without errors
```

---

## 🚀 Quick Start

### 1. Clone or Navigate to Project

```bash
cd d:\devops_pr
```

### 2. Load Environment Variables

```bash
# Windows PowerShell
Get-Content .env | ForEach-Object { if ($_ -and -not $_.StartsWith('#')) { $_.Split('=')[0] | ForEach-Object { [Environment]::SetEnvironmentVariable($_, $_.Split('=')[1]) } } }

# Windows CMD
type .env
```

### 3. Start the Application

```bash
# Start all services in detached mode
docker-compose up -d

# Verify all services are running
docker-compose ps
```

### 4. Access the Application

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend**: [http://localhost:5000](http://localhost:5000)
- **API Docs**: [http://localhost:5000/health](http://localhost:5000/health)

---

## 📁 Project Structure

```
devops_pr/
├── backend/
│   ├── server.js              # Express server with API routes
│   ├── db.js                  # MySQL database configuration
│   ├── package.json           # Node.js dependencies
│   ├── Dockerfile             # Backend Docker image
│   └── .dockerignore
│
├── frontend/
│   ├── index.html             # HTML with embedded CSS and JavaScript
│   ├── nginx.conf             # Nginx web server configuration
│   ├── Dockerfile             # Frontend Docker image
│   └── .dockerignore
│
├── database/
│   └── init.sql               # MySQL initialization script
│
├── docker-compose.yml         # Multi-container orchestration
├── Jenkinsfile                # Jenkins CI/CD pipeline
├── .env                       # Environment variables
├── .gitignore                 # Git ignore rules
├── .dockerignore              # Docker build ignore rules
└── README.md                  # This file
```

---

## 🔧 Services

### 1. Frontend Service

**Image**: `nginx:alpine`  
**Port**: 3000 (external) → 80 (internal)  
**Purpose**: Serve static HTML interface

**Features**:
- Lightweight Alpine Linux base
- Static file serving
- Built-in caching
- Health check enabled
- Auto-restart on failure

**Files**:
- `frontend/index.html` - Interactive UI
- `frontend/nginx.conf` - Nginx configuration
- `frontend/Dockerfile` - Docker image definition

### 2. Backend Service

**Image**: `node:18-alpine`  
**Port**: 5000 (external) → 5000 (internal)  
**Purpose**: Express.js API server

**Features**:
- Node.js 18 LTS
- Express.js framework
- MySQL connection pool
- Async/await patterns
- CORS support
- Error handling
- Health check enabled

**Environment Variables**:
```
DB_HOST=db
DB_PORT=3306
DB_USER=root
DB_PASSWORD=rootpassword
DB_NAME=testdb
```

**Files**:
- `backend/server.js` - API routes and logic
- `backend/db.js` - Database connection
- `backend/package.json` - Dependencies
- `backend/Dockerfile` - Docker image definition

### 3. Database Service

**Image**: `mysql:8.0`  
**Port**: 3306 (external) → 3306 (internal)  
**Purpose**: Data persistence and management

**Features**:
- MySQL 8.0
- Automatic initialization
- Sample data inserted
- Persistent volume
- Health check enabled
- Character set: UTF-8

**Database Details**:
- **Database**: testdb
- **Table**: users
- **Columns**: id (INT, AUTO_INCREMENT), name (VARCHAR(100)), created_at (TIMESTAMP)

**Files**:
- `database/init.sql` - Initialization script

---

## ⚙️ Configuration

### Environment Variables (.env)

Key configuration variables:

```bash
# Application
NODE_ENV=production
APP_NAME=multi-container-app

# Database
DB_HOST=db                      # Internal service name
DB_PORT=3306
DB_USER=root
DB_PASSWORD=rootpassword        # ⚠️  Change in production
DB_NAME=testdb

# Ports
FRONTEND_PORT=3000
BACKEND_PORT=5000

# Docker
COMPOSE_PROJECT_NAME=devops-app
```

### Modifying Configuration

**To change database credentials**:

1. Edit `.env` file:
```bash
DB_PASSWORD=mynewsecurepassword
DB_USER=myuser
```

2. Delete existing database volume (data will be lost):
```bash
docker volume rm devops-app_mysql-volume
```

3. Restart services:
```bash
docker-compose down
docker-compose up -d
```

---

## ▶️ Running the Application

### Build and Start

```bash
# Build images and start services
docker-compose up -d --build

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Stop Services

```bash
# Stop all services (data persisted)
docker-compose stop

# Remove all containers (data persisted)
docker-compose down

# Remove everything including volumes (⚠️ data will be deleted)
docker-compose down -v
```

### Scale Services

```bash
# Scale backend to 3 instances (requires port mapping adjustment)
docker-compose up -d --scale backend=3
```

---

## 🔌 API Endpoints

### Backend API Routes

#### 1. Health Check
```bash
GET /health

Response (200 OK):
{
  "status": "healthy",
  "service": "backend-api"
}
```

#### 2. Root Status
```bash
GET /

Response (200 OK):
{
  "status": "success",
  "message": "Backend Running",
  "timestamp": "2024-04-16T10:30:45.123Z"
}
```

#### 3. Get All Users
```bash
GET /users

Response (200 OK):
{
  "status": "success",
  "data": [
    { "id": 1, "name": "Alice Johnson" },
    { "id": 2, "name": "Bob Smith" },
    { "id": 3, "name": "Charlie Brown" },
    { "id": 4, "name": "Diana Prince" },
    { "id": 5, "name": "Eve Wilson" }
  ],
  "count": 5,
  "timestamp": "2024-04-16T10:30:45.123Z"
}
```

### Test Endpoints with curl

```bash
# Test backend health
curl http://localhost:5000/health

# Test backend root
curl http://localhost:5000/

# Get users from database
curl http://localhost:5000/users | python -m json.tool

# Test frontend
curl http://localhost:3000
```

---

## 🌐 Accessing the Application

### Frontend Application

Open browser and navigate to:

```
http://localhost:3000
```

**Features**:
- Real-time health status
- Backend connection indicator
- Live user data from database
- Automatic page refresh
- Error handling with user feedback
- Responsive design

### Backend API

Base URL: `http://localhost:5000`

Test with:
```bash
# Using curl
curl -X GET http://localhost:5000/users

# Using PowerShell
Invoke-WebRequest -Uri "http://localhost:5000/users" -Method GET | ConvertFrom-Json

# Using Python
python -c "import requests; print(requests.get('http://localhost:5000/users').json())"
```

### Database Access

Connect directly to MySQL:

```bash
# Using docker-compose
docker-compose exec db mysql -uroot -prootpassword -Dtestdb

# Inside interactive shell
mysql> SELECT * FROM users;
mysql> DESCRIBE users;
mysql> EXIT;
```

---

## 🐳 Docker Compose Commands

### Essential Commands

```bash
# Start all services
docker-compose up -d

# Stop services
docker-compose stop

# Start existing services
docker-compose start

# Remove stopped services
docker-compose rm -f

# Restart services
docker-compose restart

# View service status
docker-compose ps

# View service logs
docker-compose logs -f

# Execute command in container
docker-compose exec backend node --version
docker-compose exec db mysql --version

# Remove all services and volumes
docker-compose down -v
```

### Advanced Commands

```bash
# Rebuild images without cache
docker-compose build --no-cache

# View container processes
docker-compose top

# Validate docker-compose.yml
docker-compose config

# View detailed service information
docker-compose logs --tail=50 backend

# Pull latest images
docker-compose pull
```

---

## 🔄 Jenkins Pipeline

### Pipeline Stages

The Jenkinsfile includes 7 automated stages:

1. **Clone Repository** - Checkout code from SCM
2. **Validate Configuration** - Verify docker-compose.yml syntax
3. **Build Docker Images** - Build backend and frontend images
4. **Cleanup Old Containers** - Stop and remove previous instances
5. **Deploy Application** - Start all services with docker-compose
6. **Health Check** - Verify all services are responding
7. **Verification** - Display detailed service status

### Running Jenkins Pipeline

#### Setup Jenkins Job

1. Create new Freestyle job or Pipeline job
2. Configure source control to point to repository
3. Add Jenkinsfile from SCM
4. Build triggers:
   - Poll SCM: `H/15 * * * *` (every 15 minutes)
   - Or manual trigger

#### Pipeline Execution

```bash
# Jenkins automatically executes stages:
# ✓ Clones repository
# ✓ Validates configuration
# ✓ Builds Docker images
# ✓ Deploys with docker-compose
# ✓ Performs health checks
# ✓ Displays verification report
```

#### View Pipeline Status

- Jenkins UI: Monitor build progress
- Console Output: Detailed logs of each stage
- Blue Ocean: Visual pipeline representation

### Jenkins Configuration

Ensure Docker is accessible to Jenkins:

```bash
# Add Jenkins user to docker group (Linux)
sudo usermod -aG docker jenkins

# Verify Docker access
sudo -u jenkins docker ps
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Port Already in Use

```bash
# Check which process uses port 3000
netstat -ano | findstr :3000      # Windows CMD
lsof -i :3000                      # Linux/Mac

# Stop the conflicting process or change port in docker-compose.yml
```

#### 2. Database Connection Error

```bash
# Check database logs
docker-compose logs db

# Verify database is running
docker-compose exec db mysqladmin -uroot -prootpassword ping

# Check environment variables
docker-compose exec backend env | grep DB_
```

#### 3. Frontend Can't Connect to Backend

```bash
# Verify backend is running
docker-compose ps backend

# Check backend logs
docker-compose logs backend

# Test connectivity from frontend container
docker-compose exec frontend curl http://backend:5000/health

# Verify Docker network
docker network inspect devops-app_app-network
```

#### 4. Service Crashes After Startup

```bash
# View container logs
docker-compose logs --tail=50 backend

# Inspect container
docker inspect app-backend

# Rebuild affected service
docker-compose up -d --build backend
```

#### 5. Rebuild Everything

```bash
# Complete reset
docker-compose down -v
docker system prune -a
docker-compose build --no-cache
docker-compose up -d

# Verify
docker-compose ps
```

### Debug Commands

```bash
# Get container shell access
docker-compose exec backend sh         # Backend shell
docker-compose exec frontend sh        # Frontend shell
docker-compose exec db bash            # Database shell

# Check resource usage
docker stats

# View all Docker networks
docker network ls

# Inspect specific network
docker network inspect devops-app_app-network

# View volumes
docker volume ls

# Inspect volume
docker volume inspect devops-app_mysql-volume
```

---

## 👨‍💻 Development

### Development Mode

For local development with hot-reload:

1. **Enable volume mounts** in docker-compose.yml:

```yaml
backend:
  volumes:
    - ./backend:/app
    - /app/node_modules
```

2. **Install dev dependencies**:

```bash
npm install --save-dev nodemon
```

3. **Update package.json scripts**:

```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}
```

4. **Run development server**:

```bash
docker-compose up backend
```

### Local Testing

```bash
# Install dependencies locally
cd backend
npm install

# Run locally (requires MySQL running)
npm start

# Test endpoints
curl http://localhost:5000/health
```

### Frontend Development

Edit `frontend/index.html` directly and refresh browser at `http://localhost:3000`

---

## 📚 Best Practices

### Security

✅ Use strong passwords for MySQL  
✅ Don't commit `.env` file to git  
✅ Use read-only volumes when possible  
✅ Limit container resource usage  
✅ Keep images updated  
✅ Use specific version tags (not `latest`)  

### Performance

✅ Use Alpine images for smaller size  
✅ Implement multi-stage builds  
✅ Cache Docker layers effectively  
✅ Set resource limits  
✅ Use connection pooling for databases  
✅ Enable health checks  

### Reliability

✅ Implement proper error handling  
✅ Use restart policies  
✅ Set dependency checks with `depends_on`  
✅ Monitor container logs  
✅ Use health checks  
✅ Graceful shutdown handling  

### Maintainability

✅ Document all changes  
✅ Use clear variable names  
✅ Add comments in code  
✅ Version control all configurations  
✅ Keep images separate and focused  
✅ Use environment variables for configuration  

---

## 📞 Support

For issues or questions:

1. Check Troubleshooting section
2. Review container logs: `docker-compose logs`
3. Verify configuration in `.env`
4. Test individual services
5. Check Docker and Docker Compose versions
6. Review application logs at `backend/`, `frontend/`, `database/`

---

## 📄 License

MIT License - Feel free to use this template for your projects

---

## 🎓 Learning Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Express.js Documentation](https://expressjs.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)

---

**Happy containerizing! 🚀**
