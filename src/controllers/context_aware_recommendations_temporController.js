/**
 * AI Product Recommendation Engine - Controller Handler for Day 15
 * Capability: Context-Aware Recommendations (Temporal, Seasonal & Device Context)
 */
const { ContextAwareRecommendationsTempor } = require('../features/context_aware_recommendations_tempor');

class ContextAwareRecommendationsTemporController {
  constructor(config = {}) {
    this.service = new ContextAwareRecommendationsTempor(config);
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

module.exports = { ContextAwareRecommendationsTemporController };
