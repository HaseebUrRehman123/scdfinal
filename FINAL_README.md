# 🏥 Healthcare Appointment Management System - Complete Implementation

##  Quick Start

### Start All Services Locally

Open 6 PowerShell terminals and run these commands (one in each terminal):

**Terminal 1 - API Gateway (Port 4000)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\api-gateway"
npm start
```

**Terminal 2 - Auth Service (Port 4001)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\auth-service"
npm start
```

**Terminal 3 - Patient Service (Port 4002)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\patient-service"
npm start
```

**Terminal 4 - Doctor Service (Port 4003)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\doctor-service"
npm start
```

**Terminal 5 - Appointment Service (Port 4004)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\appointment-service"
npm start
```

**Terminal 6 - Notification Service (Port 4005)**
```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1\notification-service"
npm start
```


### 1. API Gateway Dockerfile

**File**: `api-gateway/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4000

CMD ["npm", "start"]
```

---

### 2. Auth Service Dockerfile

**File**: `auth-service/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4001

CMD ["node", "server.js"]
```

---

### 3. Patient Service Dockerfile

**File**: `patient-service/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4002

CMD ["node", "server.js"]
```

---

### 4. Doctor Service Dockerfile

**File**: `doctor-service/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4003

CMD ["node", "server.js"]
```

---

### 5. Appointment Service Dockerfile

**File**: `appointment-service/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4004

CMD ["node", "server.js"]
```

---

### 6. Notification Service Dockerfile

**File**: `notification-service/Dockerfile`

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4005

CMD ["node", "server.js"]
```

---

### 7. Docker Compose Configuration

**File**: `docker-compose.yml`

```yaml
version: '3.8'

services:
  api-gateway:
    build: ./api-gateway
    container_name: api-gateway
    ports:
      - "4000:4000"
    environment:
      - AUTH_SERVICE=http://auth-service:4001
      - PATIENT_SERVICE=http://patient-service:4002
      - DOCTOR_SERVICE=http://doctor-service:4003
      - APPOINTMENT_SERVICE=http://appointment-service:4004
    depends_on:
      - auth-service
      - patient-service
      - doctor-service
      - appointment-service
      - notification-service
    networks:
      - healthcare-network
    restart: unless-stopped

  auth-service:
    build: ./auth-service
    container_name: auth-service
    ports:
      - "4001:4001"
    networks:
      - healthcare-network
    restart: unless-stopped

  patient-service:
    build: ./patient-service
    container_name: patient-service
    ports:
      - "4002:4002"
    networks:
      - healthcare-network
    restart: unless-stopped

  doctor-service:
    build: ./doctor-service
    container_name: doctor-service
    ports:
      - "4003:4003"
    networks:
      - healthcare-network
    restart: unless-stopped

  appointment-service:
    build: ./appointment-service
    container_name: appointment-service
    ports:
      - "4004:4004"
    depends_on:
      - notification-service
    networks:
      - healthcare-network
    restart: unless-stopped

  notification-service:
    build: ./notification-service
    container_name: notification-service
    ports:
      - "4005:4005"
    networks:
      - healthcare-network
    restart: unless-stopped

networks:
  healthcare-network:
    driver: bridge
```

---



## ✅ Steps Completed

### Step 1: Repository Setup ✅
- Cloned the healthcare appointment system from GitHub
- Analyzed the 6 microservices architecture

### Step 2: Local Development ✅
- Installed npm dependencies for all 6 services
- Started all services on their designated ports:
  - API Gateway: Port 4000
  - Auth Service: Port 4001
  - Patient Service: Port 4002
  - Doctor Service: Port 4003
  - Appointment Service: Port 4004
  - Notification Service: Port 4005

### Step 3: Docker Containerization ✅
- Created Dockerfile for each service (6 files)
- Created .dockerignore for build optimization

### Step 4: Service Configuration ✅
- Updated API Gateway to route to services
- Configured environment variables for Docker
- Added error handling to service calls
- Implemented service discovery

### Step 5: Docker Compose Setup ✅
- Created docker-compose.yml with all 6 services
- Configured custom bridge network (healthcare-network)
- Set up service dependencies
- Configured port mappings

### Step 6: GitHub Actions CI/CD ✅
- Created build-all.yml for simultaneous builds
- Created 6 individual service workflows
- Configured Docker image building
- Set up registry push capability

---

## 🐳 Docker Deployment

### Build All Services

```bash
cd "c:\Users\hasii\Downloads\scd-final - haseeb 22i-2643\Final_SCD_Q1"
docker-compose build
```

### Start All Services

docker-compose up -d


### Check Service Status

```bash
docker-compose ps

### Issue: Service Not Responding

**Solution**: Restart the service


1. Run: `npm start` again

### Issue: API Gateway Cannot Reach Services

**Solution**: Ensure all services are running



### Issue: Docker Build Fails

**Solution**: Clear Docker cache and rebuild


