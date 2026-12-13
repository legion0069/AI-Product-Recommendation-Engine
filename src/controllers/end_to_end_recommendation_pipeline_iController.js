/**
 * AI Product Recommendation Engine - Controller Handler for Day 28
 * Capability: End-to-End Recommendation Pipeline Integration & Stress Testing
 */
const { EndToEndRecommendationPipelineI } = require('../features/end_to_end_recommendation_pipeline_i');

class EndToEndRecommendationPipelineIController {
  constructor(config = {}) {
    this.service = new EndToEndRecommendationPipelineI(config);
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

module.exports = { EndToEndRecommendationPipelineIController };
