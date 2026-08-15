const express = require('express');
const { getTreasuryAnalytics } = require('../controllers/analyticsController');
const { auth, requireCorporate } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/analytics/treasury/:id
// @desc    Get corporate treasury analytics
// @access  Private (Corporate only)
router.get('/treasury/:id', auth, requireCorporate, getTreasuryAnalytics);

module.exports = router;
