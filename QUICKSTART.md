# 🚀 Quick Start Guide - LibraNova

## Get Running in 5 Minutes!

### Step 1: Install Prerequisites (if needed)

**Node.js & npm:**
- Download from https://nodejs.org/ (v14 or higher)
- Verify: `node --version` and `npm --version`

**MongoDB:**
- **Windows**: Download from mongodb.com and install
- **macOS**: `brew install mongodb-community`
- **Linux**: `sudo apt install mongodb`

### Step 2: Start MongoDB

```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 3: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies (only first time)
npm install

# Seed database with sample data
node seeder.js

# Start server
npm start
```

✅ Backend running at http://localhost:5000

### Step 4: Setup Frontend (New Terminal)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (only first time)
npm install

# Start development server
npm start
```

✅ Frontend opens at http://localhost:3000

### Step 5: Login & Explore!

**Demo Accounts:**

**Admin Account:**
- Email: `admin@library.com`
- Password: `password123`

**Librarian Account:**
- Email: `librarian@library.com`
- Password: `password123`

**Regular User:**
- Email: `user@library.com`
- Password: `password123`

## 🎯 What to Try

### As a User:
1. Browse the catalog
2. Search for books
3. Borrow a book
4. View your dashboard
5. Renew a book
6. Add a review

### As a Librarian:
1. Add a new book
2. Process a return
3. View analytics
4. Check overdue books
5. Update book information

### As an Admin:
1. View all users
2. Manage system settings
3. Access comprehensive analytics
4. Delete books if needed

## 🔧 Common Issues

**MongoDB not starting?**
```bash
# Check if MongoDB is installed
mongod --version

# Manual start
mongod --dbpath /path/to/data/directory
```

**Port already in use?**
```bash
# Find process on port 5000
lsof -i :5000

# Kill it
kill -9 <PID>
```

**Dependencies error?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

1. Read the full [README.md](README.md)
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
3. Review [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for complete details

## 🎉 You're All Set!

Start borrowing books and managing your library! 📖✨

For help: Check the documentation or review the code comments.
