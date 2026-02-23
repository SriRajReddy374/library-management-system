const express = require('express');
const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  searchBooks,
  addReview
} = require('../controllers/bookController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(getBooks)
  .post(protect, authorize('librarian', 'admin'), createBook);

router.route('/:id')
  .get(getBook)
  .put(protect, authorize('librarian', 'admin'), updateBook)
  .delete(protect, authorize('admin'), deleteBook);

router.get('/search/:query', searchBooks);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
