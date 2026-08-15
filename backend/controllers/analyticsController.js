const Corporate = require('../models/Corporate');
const LoanDetails = require('../models/LoanDetails');

// @desc    Get corporate treasury analytics
// @route   GET /api/analytics/treasury/:id
// @access  Private (Corporate only)
const getTreasuryAnalytics = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify access
    if (req.user.user_type.toUpperCase() !== 'CORPORATE') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const corporate = await Corporate.findOne({ corporate_id: id });
    
    if (!corporate) {
      return res.status(404).json({ success: false, message: 'Corporate profile not found' });
    }

    if (corporate.user_id !== req.user.user_id) {
      return res.status(403).json({ success: false, message: 'Not authorized for this treasury' });
    }

    // Aggregation 1: Expected Yield
    const yieldAggregation = await LoanDetails.aggregate([
      { $match: { corporate_id: id, loan_status: 'active' } },
      {
        $group: {
          _id: null,
          totalPrincipal: { $sum: '$principal_amount' },
          weightedInterestSum: { $sum: { $multiply: ['$principal_amount', '$interest_rate'] } }
        }
      },
      {
        $project: {
          expected_yield: {
            $cond: [
              { $eq: ['$totalPrincipal', 0] }, 
              0, 
              { $divide: ['$weightedInterestSum', '$totalPrincipal'] }
            ]
          }
        }
      }
    ]);

    const expectedYield = yieldAggregation.length > 0 ? yieldAggregation[0].expected_yield : 0;

    // Aggregation 2: Risk Distribution
    const riskDistributionAggregation = await LoanDetails.aggregate([
      { $match: { corporate_id: id, loan_status: { $in: ['active', 'completed', 'overdue'] } } },
      {
        $group: {
          _id: '$risk_grade',
          count: { $sum: 1 },
          totalAmount: { $sum: '$principal_amount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Format risk distribution data for frontend charts
    const riskDistribution = riskDistributionAggregation.map(item => ({
      grade: item._id,
      count: item.count,
      amount: item.totalAmount
    }));

    // Ensure all grades A, B, C, D are present even if 0
    const grades = ['A', 'B', 'C', 'D'];
    grades.forEach(g => {
      if (!riskDistribution.find(r => r.grade === g)) {
        riskDistribution.push({ grade: g, count: 0, amount: 0 });
      }
    });
    riskDistribution.sort((a, b) => a.grade.localeCompare(b.grade));

    // Total deployed capital vs available liquidity
    const liquidityData = {
      total_treasury: corporate.total_treasury_funds,
      deployed_capital: corporate.allocated_funds,
      available_liquidity: corporate.available_funds
    };

    res.json({
      success: true,
      data: {
        liquidity: liquidityData,
        expected_yield: parseFloat(expectedYield.toFixed(2)),
        risk_distribution: riskDistribution
      }
    });

  } catch (error) {
    console.error('Treasury analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error generating analytics'
    });
  }
};

module.exports = {
  getTreasuryAnalytics
};
