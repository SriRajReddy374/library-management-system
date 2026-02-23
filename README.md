# LibraNova - Library Management System

A comprehensive, full-stack library management system built with modern web technologies to address the challenges faced by conventional libraries in integrating various formats, cataloguing, resource tracking, and analytics.

## 🚀 Features

### Core Functionality
- **Multi-Format Support**: Physical books, e-books, audiobooks, multimedia, and journals
- **Intuitive Cataloguing**: Advanced search, filtering, and intelligent tagging
- **Real-Time Tracking**: Monitor resource availability and circulation patterns
- **User Management**: Comprehensive patron profiles with borrowing history
- **Advanced Analytics**: Dashboard with insights into collection usage and trends
- **Transaction Management**: Borrow, return, renew, and reservation system
- **Fine Management**: Automatic calculation and tracking of overdue fines
- **Review System**: Users can rate and review books

### User Roles
- **Admin**: Full system access, user management, analytics
- **Librarian**: Book management, transaction processing, analytics access
- **User**: Browse catalog, borrow books, view profile, manage reservations

## 🛠️ Technology Stack

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **MongoDB** with **Mongoose** - Database and ORM
- **JWT** - Authentication and authorization
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP requests
- **Recharts** - Data visualization
- **React Toastify** - Notifications

### Additional Technologies
- **HTML5** & **CSS3** - Markup and styling
- **JavaScript (ES6+)** - Programming language
- **RESTful API** - Backend architecture

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn** package manager

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd library-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already exists, but verify configuration)
# Update MongoDB URI if needed in .env file

# Start MongoDB (if not already running)
# On Windows: mongod
# On macOS/Linux: sudo systemctl start mongod

# Seed the database with sample data
node seeder.js

# Start the backend server
npm start
# or for development with auto-restart
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will run on `http://localhost:3000`

## 🎯 Default Login Credentials

After seeding the database, you can log in with these accounts:

**Admin Account:**
- Email: `admin@library.com`
- Password: `password123`

**Librarian Account:**
- Email: `librarian@library.com`
- Password: `password123`

**User Account:**
- Email: `user@library.com`
- Password: `password123`

## 📁 Project Structure

```
library-management-system/
│
├── backend/                    # Node.js backend
│   ├── config/                # Configuration files
│   │   └── db.js             # MongoDB connection
│   ├── controllers/           # Request handlers
│   │   ├── authController.js
│   │   ├── bookController.js
│   │   ├── transactionController.js
│   │   └── analyticsController.js
│   ├── middleware/            # Custom middleware
│   │   └── auth.js           # JWT authentication
│   ├── models/                # Mongoose schemas
│   │   ├── User.js
│   │   ├── Book.js
│   │   └── Transaction.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── books.js
│   │   ├── transactions.js
│   │   └── analytics.js
│   ├── .env                   # Environment variables
│   ├── package.json
│   ├── seeder.js             # Database seeder
│   └── server.js             # Entry point
│
├── frontend/                   # React frontend
│   ├── public/                # Static files
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   └── Navbar.js
│   │   ├── context/          # React Context
│   │   │   └── AuthContext.js
│   │   ├── pages/            # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── BookCatalog.js
│   │   │   ├── BookDetail.js
│   │   │   ├── UserProfile.js
│   │   │   ├── Transactions.js
│   │   │   ├── Analytics.js
│   │   │   └── AdminPanel.js
│   │   ├── services/         # API services
│   │   │   └── api.js
│   │   ├── App.js            # Main component
│   │   ├── App.css           # Styles
│   │   └── index.js          # Entry point
│   └── package.json
│
└── README.md                   # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updatedetails` - Update user details
- `PUT /api/auth/updatepassword` - Update password

### Books
- `GET /api/books` - Get all books (with pagination & filters)
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book (Librarian/Admin)
- `PUT /api/books/:id` - Update book (Librarian/Admin)
- `DELETE /api/books/:id` - Delete book (Admin)
- `GET /api/books/search/:query` - Search books
- `POST /api/books/:id/reviews` - Add review

### Transactions
- `POST /api/transactions/borrow` - Borrow a book
- `POST /api/transactions/return` - Return a book
- `POST /api/transactions/renew` - Renew borrowed book
- `POST /api/transactions/pay-fine` - Pay fine
- `GET /api/transactions/user/:userId` - Get user transactions
- `GET /api/transactions` - Get all transactions (Librarian/Admin)
- `GET /api/transactions/check-overdue` - Check overdue books

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard analytics
- `GET /api/analytics/user-stats/:userId` - Get user statistics
- `GET /api/analytics/collection` - Get collection insights

## 💡 Usage Guide

### For Users
1. **Register/Login**: Create an account or log in
2. **Browse Catalog**: Search and filter through available books
3. **Borrow Books**: Click on a book and request to borrow
4. **Manage Borrowings**: View borrowed books, due dates, and fines
5. **Review Books**: Rate and review books you've read
6. **Renew Books**: Extend borrowing period (up to 2 renewals)

### For Librarians
1. **Process Returns**: Mark books as returned and calculate fines
2. **Add Books**: Add new books to the catalog
3. **Update Catalog**: Edit book information and availability
4. **View Analytics**: Access detailed usage statistics
5. **Check Overdue**: Monitor and process overdue books

### For Admins
1. **Full Access**: All librarian features
2. **User Management**: View and manage all users
3. **Delete Books**: Remove books from the catalog
4. **System Analytics**: Access comprehensive system insights

## 🎨 Key Features Explained

### Smart Search & Filtering
- Search by title, author, ISBN, genre, or tags
- Filter by format, category, status, and more
- Advanced pagination for large collections

### Real-Time Tracking
- Monitor book availability in real-time
- Track circulation patterns
- Automated status updates (available, checked-out, overdue)

### Analytics Dashboard
- Total resources and active users
- Monthly circulation trends
- Most borrowed books
- Format and category distribution
- Collection insights and recommendations

### Fine Management
- Automatic calculation ($1 per day overdue)
- Fine tracking and payment processing
- User fine balance in profile

### Multi-Format Support
- Physical books with shelf locations
- E-books with digital links
- Audiobooks
- Multimedia resources
- Journals and periodicals

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Role-Based Access**: Different permissions for users, librarians, and admins
- **Protected Routes**: Middleware to protect sensitive endpoints
- **Input Validation**: Server-side validation for all inputs

## 🚀 Future Enhancements

- Email notifications for due dates and holds
- Mobile application
- Book reservation queue system
- Integration with external library databases
- QR code scanning for physical books
- Advanced recommendation engine
- Multi-language support
- Book condition tracking
- Inter-library loan system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email support@libranova.com or open an issue in the repository.

## 🙏 Acknowledgments

- Built to solve modern library management challenges
- Inspired by the need for digital transformation in libraries
- Designed with user experience and librarian workflows in mind

---

**Made with ❤️ for modern libraries**
