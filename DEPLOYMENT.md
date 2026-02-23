# Complete Installation & Deployment Guide

## 📦 Quick Start (5 Minutes)

### Prerequisites Check
```bash
# Check Node.js version (should be v14+)
node --version

# Check npm version
npm --version

# Check MongoDB status
# Windows:
sc query MongoDB
# macOS/Linux:
sudo systemctl status mongod
```

### Option 1: Automated Setup Script

Create a file named `setup.sh` (macOS/Linux) or `setup.bat` (Windows):

**For macOS/Linux (setup.sh):**
```bash
#!/bin/bash

echo "🚀 Setting up LibraNova Library Management System..."

# Start MongoDB
sudo systemctl start mongod

# Backend Setup
echo "📦 Installing backend dependencies..."
cd backend
npm install
node seeder.js
npm start &

# Frontend Setup
echo "🎨 Installing frontend dependencies..."
cd ../frontend
npm install
npm start

echo "✅ Setup complete! Open http://localhost:3000"
```

**For Windows (setup.bat):**
```batch
@echo off
echo Setting up LibraNova Library Management System...

REM Start MongoDB
net start MongoDB

REM Backend Setup
echo Installing backend dependencies...
cd backend
call npm install
call node seeder.js
start npm start

REM Frontend Setup
echo Installing frontend dependencies...
cd ..\frontend
call npm install
call npm start

echo Setup complete! Open http://localhost:3000
```

### Option 2: Manual Setup (Step-by-Step)

#### Step 1: Start MongoDB
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Step 2: Backend Setup
```bash
cd backend
npm install
node seeder.js
npm start
```

Keep this terminal open. Backend runs on http://localhost:5000

#### Step 3: Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm start
```

Frontend opens automatically at http://localhost:3000

## 🗄️ MongoDB Setup Options

### Option A: Local MongoDB

#### Installation

**Windows:**
1. Download MongoDB Community Server from mongodb.com
2. Run installer with default settings
3. MongoDB installs as Windows service
4. Verify: `sc query MongoDB`

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)

1. Go to mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string
4. Update `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/library_management?retryWrites=true&w=majority
```

### Option C: Docker MongoDB

```bash
# Pull and run MongoDB container
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Verify running
docker ps
```

## 🔧 Environment Configuration

### Backend (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/library_management

# JWT Secret (Change in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Optional: Email Configuration (for future features)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Frontend Configuration
Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment (Heroku)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
cd backend
heroku create libranova-api

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret
heroku config:set MONGODB_URI=your_mongodb_atlas_uri

# Deploy
git init
git add .
git commit -m "Initial backend"
heroku git:remote -a libranova-api
git push heroku main

# Seed database
heroku run node seeder.js
```

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel login
vercel

# Follow prompts and deploy
```

### Frontend Deployment (Netlify)

```bash
# Build production version
cd frontend
npm run build

# Deploy to Netlify
# 1. Go to netlify.com
# 2. Drag & drop 'build' folder
# or use Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Full Stack Deployment (DigitalOcean)

#### 1. Create Droplet
- Ubuntu 22.04 LTS
- At least 2GB RAM
- SSH access configured

#### 2. Server Setup
```bash
# Connect via SSH
ssh root@your_server_ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install nginx -y

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

#### 3. Deploy Application
```bash
# Clone repository
cd /var/www
git clone your_repository_url library-management

# Backend setup
cd library-management/backend
npm install
node seeder.js
pm2 start server.js --name library-api
pm2 save
pm2 startup

# Frontend build
cd ../frontend
npm install
npm run build
```

#### 4. Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/library-management
```

Add configuration:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    # Frontend
    location / {
        root /var/www/library-management/frontend/build;
        try_files $uri /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/library-management /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 🔍 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start if stopped
sudo systemctl start mongod

# Check logs
sudo tail -f /var/log/mongodb/mongod.log
```

#### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# or on Windows
netstat -ano | findstr :5000

# Kill process
kill -9 <PID>
# or on Windows
taskkill /PID <PID> /F
```

#### CORS Issues
Update backend `server.js`:
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000', // or your frontend URL
  credentials: true
}));
```

#### Build Errors
```bash
# Clear cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📊 Performance Optimization

### Backend
```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api', limiter);
```

### Frontend
```bash
# Optimize build
npm run build

# Analyze bundle size
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

### MongoDB
```javascript
// Add indexes for frequent queries
db.books.createIndex({ title: "text", author: "text" });
db.books.createIndex({ category: 1, format: 1 });
db.transactions.createIndex({ user: 1, status: 1 });
```

## 🔐 Security Checklist

- [ ] Change default JWT secret in production
- [ ] Use HTTPS (SSL certificate)
- [ ] Set up firewall rules
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Sanitize user inputs
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted origins
- [ ] Regular security audits: `npm audit`

## 📈 Monitoring

### Application Monitoring
```bash
# PM2 monitoring
pm2 monit

# View logs
pm2 logs library-api

# Application metrics
pm2 install pm2-server-monit
```

### Database Monitoring
```bash
# MongoDB stats
mongo
use library_management
db.stats()
```

## 🔄 Updates & Maintenance

```bash
# Update dependencies
npm update

# Security updates
npm audit fix

# Backup MongoDB
mongodump --db library_management --out /backups/

# Restore MongoDB
mongorestore --db library_management /backups/library_management/
```

---

For additional help, consult the main README.md or open an issue on GitHub.
