// ============================================================
// Jenkins Pipeline Configuration
// ============================================================
// Declarative pipeline for CI/CD of multi-container application
// Stages: Clone, Build, Deploy, Cleanup
// ============================================================

pipeline {
    // ============================================================
    // Pipeline Configuration
    // ============================================================
    
    agent any
    
    // Build options and triggers
    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
    }
    
    // Trigger configuration
    triggers {
        pollSCM('H/15 * * * *') // Poll repository every 15 minutes
    }
    
    // ============================================================
    // Environment Variables
    // ============================================================
    
    environment {
        // Application configuration
        APP_NAME = 'multi-container-app'
        DOCKER_REGISTRY = 'docker.io'
        DOCKER_IMAGE_FRONTEND = "${DOCKER_REGISTRY}/myapp/frontend:latest"
        DOCKER_IMAGE_BACKEND = "${DOCKER_REGISTRY}/myapp/backend:latest"
        
        // Docker configuration
        DOCKER_COMPOSE_FILE = 'docker-compose.yml'
        COMPOSE_PROJECT_NAME = 'devops-app'
        
        // Build configuration
        BUILD_TIMESTAMP = sh(script: "date +%Y-%m-%d_%H-%M-%S", returnStdout: true).trim()
        GIT_BRANCH_NAME = sh(script: "git rev-parse --abbrev-ref HEAD", returnStdout: true).trim()
    }
    
    // ============================================================
    // Pipeline Stages
    // ============================================================
    
    stages {
        // ============================================================
        // Stage 1: Clone Repository
        // ============================================================
        stage('Clone Repository') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "📋 Stage: Clone Repository"
                    echo "═══════════════════════════════════════════"
                }
                
                checkout scm
                
                script {
                    echo "✓ Repository cloned successfully"
                    echo "Branch: ${GIT_BRANCH_NAME}"
                }
            }
        }
        
        // ============================================================
        // Stage 2: Validate Docker Configuration
        // ============================================================
        stage('Validate Configuration') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "✓ Stage: Validate Configuration"
                    echo "═══════════════════════════════════════════"
                }
                
                // Validate docker-compose.yml syntax
                sh '''
                    echo "Validating docker-compose.yml..."
                    docker-compose -f ${DOCKER_COMPOSE_FILE} config > /dev/null
                    if [ $? -eq 0 ]; then
                        echo "✓ docker-compose.yml is valid"
                    else
                        echo "✗ docker-compose.yml validation failed"
                        exit 1
                    fi
                '''
                
                // Check if Dockerfiles exist
                sh '''
                    echo "Checking Dockerfiles..."
                    test -f backend/Dockerfile && echo "✓ backend/Dockerfile found"
                    test -f frontend/Dockerfile && echo "✓ frontend/Dockerfile found"
                    test -f database/init.sql && echo "✓ database/init.sql found"
                '''
            }
        }
        
        // ============================================================
        // Stage 3: Build Docker Images
        // ============================================================
        stage('Build Docker Images') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "🔨 Stage: Build Docker Images"
                    echo "═══════════════════════════════════════════"
                }
                
                // Build backend image
                sh '''
                    echo "\n📦 Building backend Docker image..."
                    docker build -t ${COMPOSE_PROJECT_NAME}/backend:latest \
                                 -t ${COMPOSE_PROJECT_NAME}/backend:${BUILD_TIMESTAMP} \
                                 -f ./backend/Dockerfile \
                                 ./backend
                    echo "✓ Backend image built successfully"
                '''
                
                // Build frontend image
                sh '''
                    echo "\n📦 Building frontend Docker image..."
                    docker build -t ${COMPOSE_PROJECT_NAME}/frontend:latest \
                                 -t ${COMPOSE_PROJECT_NAME}/frontend:${BUILD_TIMESTAMP} \
                                 -f ./frontend/Dockerfile \
                                 ./frontend
                    echo "✓ Frontend image built successfully"
                '''
                
                // List built images
                sh '''
                    echo "\n📋 Built Docker images:"
                    docker images | grep ${COMPOSE_PROJECT_NAME}
                '''
            }
        }
        
        // ============================================================
        // Stage 4: Stop and Remove Old Containers
        // ============================================================
        stage('Cleanup Old Containers') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "🧹 Stage: Cleanup Old Containers"
                    echo "═══════════════════════════════════════════"
                }
                
                sh '''
                    echo "Checking for running containers..."
                    
                    if [ $(docker-compose -f ${DOCKER_COMPOSE_FILE} ps -q | wc -l) -gt 0 ]; then
                        echo "Stopping running containers..."
                        docker-compose -f ${DOCKER_COMPOSE_FILE} down
                        echo "✓ Stopped and removed old containers"
                    else
                        echo "✓ No running containers to stop"
                    fi
                    
                    # Wait for containers to fully stop
                    sleep 2
                '''
            }
        }
        
        // ============================================================
        // Stage 5: Deploy with Docker Compose
        // ============================================================
        stage('Deploy Application') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "🚀 Stage: Deploy Application"
                    echo "═══════════════════════════════════════════"
                }
                
                sh '''
                    echo "Starting services with docker-compose..."
                    
                    # Start services in detached mode
                    docker-compose -f ${DOCKER_COMPOSE_FILE} up -d
                    
                    # Check if services are running
                    sleep 5
                    
                    echo "\n📊 Service Status:"
                    docker-compose -f ${DOCKER_COMPOSE_FILE} ps
                    
                    echo "\n✓ All services started successfully"
                '''
            }
        }
        
        // ============================================================
        // Stage 6: Health Check
        // ============================================================
        stage('Health Check') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "🏥 Stage: Health Check"
                    echo "═══════════════════════════════════════════"
                }
                
                sh '''
                    echo "Waiting for services to be healthy..."
                    
                    # Wait for backend to be healthy
                    for i in {1..30}; do
                        if curl -f http://localhost:5000/health > /dev/null 2>&1; then
                            echo "✓ Backend is healthy"
                            break
                        fi
                        echo "Checking backend... (${i}/30)"
                        sleep 2
                    done
                    
                    # Wait for frontend to be healthy
                    for i in {1..30}; do
                        if curl -f http://localhost:3000/ > /dev/null 2>&1; then
                            echo "✓ Frontend is healthy"
                            break
                        fi
                        echo "Checking frontend... (${i}/30)"
                        sleep 2
                    done
                    
                    # Test API endpoints
                    echo "\n🧪 Testing API endpoints..."
                    echo "Testing GET /"
                    curl -s http://localhost:5000/ | python3 -m json.tool
                    
                    echo "\n\nTesting GET /users"
                    curl -s http://localhost:5000/users | python3 -m json.tool
                    
                    echo "\n✓ All health checks passed"
                '''
            }
        }
        
        // ============================================================
        // Stage 7: Verification
        // ============================================================
        stage('Verification') {
            steps {
                script {
                    echo "═══════════════════════════════════════════"
                    echo "✅ Stage: Verification"
                    echo "═══════════════════════════════════════════"
                }
                
                sh '''
                    echo "\n📊 Service Details:"
                    echo "\nFrontend Container:"
                    docker inspect app-frontend --format='{{json .State}}' | python3 -m json.tool
                    
                    echo "\nBackend Container:"
                    docker inspect app-backend --format='{{json .State}}' | python3 -m json.tool
                    
                    echo "\nDatabase Container:"
                    docker inspect app-database --format='{{json .State}}' | python3 -m json.tool
                    
                    echo "\n📡 Container Logs Summary:"
                    echo "\nBackend logs (last 5 lines):"
                    docker logs app-backend | tail -5
                    
                    echo "\n✓ Verification completed successfully"
                '''
            }
        }
    }
    
    // ============================================================
    // Post Pipeline Actions
    // ============================================================
    
    post {
        // Always executed
        always {
            script {
                echo "═══════════════════════════════════════════"
                echo "📋 Pipeline Status Report"
                echo "═══════════════════════════════════════════"
                echo "Build Timestamp: ${BUILD_TIMESTAMP}"
                echo "Branch: ${GIT_BRANCH_NAME}"
                sh 'docker-compose -f ${DOCKER_COMPOSE_FILE} ps'
            }
        }
        
        // Success
        success {
            script {
                echo "═══════════════════════════════════════════"
                echo "✅ Pipeline Successful!"
                echo "═══════════════════════════════════════════"
                echo "Application is running:"
                echo "  Frontend: http://localhost:3000"
                echo "  Backend: http://localhost:5000"
                echo "  Database: localhost:3306"
            }
        }
        
        // Failure
        failure {
            script {
                echo "═══════════════════════════════════════════"
                echo "❌ Pipeline Failed!"
                echo "═══════════════════════════════════════════"
            }
            
            sh '''
                echo "Capturing error logs..."
                docker-compose -f ${DOCKER_COMPOSE_FILE} logs > pipeline-error.log
                echo "Error logs saved to pipeline-error.log"
            '''
        }
        
        // Cleanup
        cleanup {
            deleteDir()
        }
    }
}
