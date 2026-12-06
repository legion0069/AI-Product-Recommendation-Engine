/**
 * AI Product Recommendation Engine - Controller Handler for Day 21
 * Capability: User Negative Signal & Dislike Feedback Loop Processor
 */
const { UserNegativeSignalDislikeFeedbac } = require('../features/user_negative_signal_dislike_feedbac');

class UserNegativeSignalDislikeFeedbacController {
  constructor(config = {}) {
    this.service = new UserNegativeSignalDislikeFeedbac(config);
  }

  async handleRequest(req = {}) {
    try {
      const user = req.user || req.body?.user || {};
      const catalog = req.catalog || req.body?.catalog || [];
      const options = req.options || req.body?.options || {};
      const result = await this.service.computeRecommendations(user, catalog, options);
      return { statusCode: 200, data: result };
    } catch (err) {
      return { statusCode: 500, error: err.message || 'Recommendation controller error' };
    }
  }
}

module.exports = { UserNegativeSignalDislikeFeedbacController };
