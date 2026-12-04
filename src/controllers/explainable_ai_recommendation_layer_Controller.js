/**
 * AI Product Recommendation Engine - Controller Handler for Day 19
 * Capability: Explainable AI Recommendation Layer ('Why Recommended for You')
 */
const { ExplainableAiRecommendationLayer_ } = require('../features/explainable_ai_recommendation_layer_');

class ExplainableAiRecommendationLayer_Controller {
  constructor(config = {}) {
    this.service = new ExplainableAiRecommendationLayer_(config);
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

module.exports = { ExplainableAiRecommendationLayer_Controller };
