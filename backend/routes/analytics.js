const express = require('express');
const {
  getDashboardAnalytics,
  getUserStatistics,
  getCollectionInsights
} = require('../controllers/analyticsController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.get('/dashboard', protect, authorize('librarian', 'admin'), getDashboardAnalytics);
router.get('/user-stats/:userId', protect, getUserStatistics);
router.get('/collection', protect, authorize('librarian', 'admin'), getCollectionInsights);

module.exports = router;
