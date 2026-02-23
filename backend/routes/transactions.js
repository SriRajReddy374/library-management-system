const express = require('express');
const {
  borrowBook,
  returnBook,
  renewBook,
  getUserTransactions,
  getAllTransactions,
  checkOverdue,
  payFine
} = require('../controllers/transactionController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.post('/borrow', protect, borrowBook);
router.post('/return', protect, authorize('librarian', 'admin'), returnBook);
router.post('/renew', protect, renewBook);
router.post('/pay-fine', protect, payFine);

router.get('/user/:userId', protect, getUserTransactions);
router.get('/', protect, authorize('librarian', 'admin'), getAllTransactions);
router.get('/check-overdue', protect, authorize('librarian', 'admin'), checkOverdue);

module.exports = router;
