const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const User = require('../models/User');

// @desc    Borrow a book
// @route   POST /api/transactions/borrow
// @access  Private
exports.borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    // Check if book exists and is available
    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    if (book.availableCopies < 1) {
      return res.status(400).json({
        success: false,
        message: 'Book is not available for borrowing'
      });
    }

    // Check if user already borrowed this book
    const existingTransaction = await Transaction.findOne({
      user: userId,
      book: bookId,
      status: 'active'
    });

    if (existingTransaction) {
      return res.status(400).json({
        success: false,
        message: 'You already have this book borrowed'
      });
    }

    // Create due date (14 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // Create transaction
    const transaction = await Transaction.create({
      user: userId,
      book: bookId,
      transactionType: 'borrow',
      dueDate,
      processedBy: req.user.id
    });

    // Update book availability
    book.availableCopies -= 1;
    book.updateStatus();
    book.borrowHistory.push({
      user: userId,
      borrowDate: new Date()
    });
    await book.save();

    // Update user borrowed books
    const user = await User.findById(userId);
    user.borrowedBooks.push({
      book: bookId,
      borrowDate: new Date(),
      dueDate,
      status: 'borrowed'
    });
    await user.save();

    const populatedTransaction = await Transaction.findById(transaction._id)
      .populate('book', 'title author isbn')
      .populate('user', 'name email membershipId');

    res.status(201).json({
      success: true,
      data: populatedTransaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Return a book
// @route   POST /api/transactions/return
// @access  Private
exports.returnBook = async (req, res) => {
  try {
    const { transactionId } = req.body;

    // Find transaction
    const transaction = await Transaction.findById(transactionId)
      .populate('book')
      .populate('user');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    if (transaction.status !== 'active' && transaction.status !== 'overdue') {
      return res.status(400).json({
        success: false,
        message: 'This transaction is already completed'
      });
    }

    // Update transaction
    transaction.returnDate = new Date();
    transaction.status = 'completed';
    transaction.transactionType = 'return';

    // Calculate fine if overdue
    if (new Date() > transaction.dueDate) {
      transaction.calculateFine();
    }

    await transaction.save();

    // Update book availability
    const book = await Book.findById(transaction.book._id);
    book.availableCopies += 1;
    book.updateStatus();
    
    // Update borrow history
    const historyEntry = book.borrowHistory.find(
      entry => entry.user.toString() === transaction.user._id.toString() && !entry.returnDate
    );
    if (historyEntry) {
      historyEntry.returnDate = new Date();
    }
    
    await book.save();

    // Update user borrowed books
    const user = await User.findById(transaction.user._id);
    const borrowedBook = user.borrowedBooks.find(
      bb => bb.book.toString() === transaction.book._id.toString() && bb.status === 'borrowed'
    );
    
    if (borrowedBook) {
      borrowedBook.returnDate = new Date();
      borrowedBook.status = 'returned';
    }

    // Add fine to user if applicable
    if (transaction.fine.amount > 0) {
      user.fines += transaction.fine.amount;
    }

    await user.save();

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Renew a book
// @route   POST /api/transactions/renew
// @access  Private
exports.renewBook = async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    if (transaction.renewalCount >= 2) {
      return res.status(400).json({
        success: false,
        message: 'Maximum renewal limit reached'
      });
    }

    if (transaction.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Cannot renew this transaction'
      });
    }

    // Extend due date by 14 days
    transaction.dueDate = new Date(transaction.dueDate);
    transaction.dueDate.setDate(transaction.dueDate.getDate() + 14);
    transaction.renewalCount += 1;
    transaction.transactionType = 'renew';

    await transaction.save();

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user transactions
// @route   GET /api/transactions/user/:userId
// @access  Private
exports.getUserTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.params.userId })
      .populate('book', 'title author isbn coverImage format')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private/Librarian/Admin
exports.getAllTransactions = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 25;
    const startIndex = (page - 1) * limit;

    const total = await Transaction.countDocuments();

    const transactions = await Transaction.find()
      .populate('user', 'name email membershipId')
      .populate('book', 'title author isbn')
      .sort('-createdAt')
      .skip(startIndex)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Check and update overdue books
// @route   GET /api/transactions/check-overdue
// @access  Private/Librarian/Admin
exports.checkOverdue = async (req, res) => {
  try {
    const today = new Date();
    
    const overdueTransactions = await Transaction.find({
      status: 'active',
      dueDate: { $lt: today }
    }).populate('book user');

    for (let transaction of overdueTransactions) {
      transaction.status = 'overdue';
      transaction.calculateFine();
      await transaction.save();

      // Update user borrowed books status
      const user = await User.findById(transaction.user._id);
      const borrowedBook = user.borrowedBooks.find(
        bb => bb.book.toString() === transaction.book._id.toString() && bb.status === 'borrowed'
      );
      
      if (borrowedBook) {
        borrowedBook.status = 'overdue';
        await user.save();
      }
    }

    res.status(200).json({
      success: true,
      count: overdueTransactions.length,
      data: overdueTransactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Pay fine
// @route   POST /api/transactions/pay-fine
// @access  Private
exports.payFine = async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    if (transaction.fine.paid) {
      return res.status(400).json({
        success: false,
        message: 'Fine already paid'
      });
    }

    transaction.fine.paid = true;
    transaction.fine.paidDate = new Date();
    await transaction.save();

    // Update user fines
    const user = await User.findById(transaction.user);
    user.fines = Math.max(0, user.fines - transaction.fine.amount);
    await user.save();

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
