const Book = require('../models/Book');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// @desc    Get dashboard analytics
// @route   GET /api/analytics/dashboard
// @access  Private/Librarian/Admin
exports.getDashboardAnalytics = async (req, res) => {
  try {
    // Total counts
    const totalBooks = await Book.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalTransactions = await Transaction.countDocuments();
    
    // Active borrowings
    const activeBorrowings = await Transaction.countDocuments({ 
      status: { $in: ['active', 'overdue'] } 
    });
    
    // Overdue books
    const overdueBooks = await Transaction.countDocuments({ status: 'overdue' });
    
    // Available books
    const availableBooks = await Book.countDocuments({ status: 'available' });
    
    // Total fines collected
    const finesCollected = await Transaction.aggregate([
      { $match: { 'fine.paid': true } },
      { $group: { _id: null, total: { $sum: '$fine.amount' } } }
    ]);
    
    // Pending fines
    const pendingFines = await Transaction.aggregate([
      { $match: { 'fine.paid': false, 'fine.amount': { $gt: 0 } } },
      { $group: { _id: null, total: { $sum: '$fine.amount' } } }
    ]);

    // Format availability
    const formatStats = await Book.aggregate([
      { $group: { _id: '$format', count: { $sum: 1 } } }
    ]);

    // Category distribution
    const categoryStats = await Book.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Monthly circulation trends (last 12 months)
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const monthlyCirculation = await Transaction.aggregate([
      {
        $match: {
          createdAt: { $gte: twelveMonthsAgo },
          transactionType: 'borrow'
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Most borrowed books
    const mostBorrowed = await Transaction.aggregate([
      { $match: { transactionType: 'borrow' } },
      { $group: { _id: '$book', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'books',
          localField: '_id',
          foreignField: '_id',
          as: 'bookDetails'
        }
      },
      { $unwind: '$bookDetails' },
      {
        $project: {
          _id: 1,
          count: 1,
          title: '$bookDetails.title',
          author: '$bookDetails.author',
          coverImage: '$bookDetails.coverImage'
        }
      }
    ]);

    // Active members (borrowed in last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const activeMembers = await Transaction.distinct('user', {
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Recent transactions
    const recentTransactions = await Transaction.find()
      .populate('user', 'name membershipId')
      .populate('book', 'title author')
      .sort('-createdAt')
      .limit(10);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalBooks,
          totalUsers,
          totalTransactions,
          activeBorrowings,
          overdueBooks,
          availableBooks,
          activeMembers: activeMembers.length,
          finesCollected: finesCollected[0]?.total || 0,
          pendingFines: pendingFines[0]?.total || 0
        },
        formatDistribution: formatStats,
        categoryDistribution: categoryStats,
        monthlyCirculation,
        mostBorrowed,
        recentTransactions
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/analytics/user-stats/:userId
// @access  Private
exports.getUserStatistics = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Total books borrowed
    const totalBorrowed = await Transaction.countDocuments({
      user: userId,
      transactionType: 'borrow'
    });

    // Currently borrowed
    const currentlyBorrowed = await Transaction.countDocuments({
      user: userId,
      status: { $in: ['active', 'overdue'] }
    });

    // Overdue books
    const overdueCount = await Transaction.countDocuments({
      user: userId,
      status: 'overdue'
    });

    // Total fines
    const user = await User.findById(userId);
    const totalFines = user.fines;

    // Reading history
    const readingHistory = await Transaction.find({
      user: userId,
      status: 'completed'
    })
      .populate('book', 'title author category coverImage')
      .sort('-returnDate')
      .limit(20);

    // Favorite categories
    const favoriteCategories = await Transaction.aggregate([
      { $match: { user: userId, transactionType: 'borrow' } },
      {
        $lookup: {
          from: 'books',
          localField: 'book',
          foreignField: '_id',
          as: 'bookDetails'
        }
      },
      { $unwind: '$bookDetails' },
      { $group: { _id: '$bookDetails.category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalBorrowed,
          currentlyBorrowed,
          overdueCount,
          totalFines
        },
        readingHistory,
        favoriteCategories
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get collection insights
// @route   GET /api/analytics/collection
// @access  Private/Librarian/Admin
exports.getCollectionInsights = async (req, res) => {
  try {
    // Total collection value
    const totalBooks = await Book.countDocuments();
    const totalCopies = await Book.aggregate([
      { $group: { _id: null, total: { $sum: '$totalCopies' } } }
    ]);

    // Books by language
    const languageDistribution = await Book.aggregate([
      { $group: { _id: '$language', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Books by publication year
    const publicationYears = await Book.aggregate([
      { $match: { publishYear: { $exists: true, $ne: null } } },
      { $group: { _id: '$publishYear', count: { $sum: 1 } } },
      { $sort: { _id: -1 } },
      { $limit: 20 }
    ]);

    // Low stock books (less than 2 copies available)
    const lowStockBooks = await Book.find({
      availableCopies: { $lt: 2 },
      status: 'available'
    })
      .select('title author availableCopies totalCopies')
      .limit(20);

    // Books never borrowed
    const neverBorrowed = await Book.find({
      borrowHistory: { $size: 0 }
    })
      .select('title author addedDate')
      .sort('addedDate')
      .limit(20);

    // Average rating by category
    const avgRatingByCategory = await Book.aggregate([
      { $match: { 'rating.count': { $gt: 0 } } },
      {
        $group: {
          _id: '$category',
          avgRating: { $avg: '$rating.average' },
          bookCount: { $sum: 1 }
        }
      },
      { $sort: { avgRating: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalBooks,
          totalCopies: totalCopies[0]?.total || 0
        },
        languageDistribution,
        publicationYears,
        lowStockBooks,
        neverBorrowed,
        avgRatingByCategory
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
