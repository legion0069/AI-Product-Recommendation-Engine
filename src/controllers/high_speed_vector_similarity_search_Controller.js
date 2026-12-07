/**
 * AI Product Recommendation Engine - Controller Handler for Day 22
 * Capability: High-Speed Vector Similarity Search & Index Optimization
 */
const { HighSpeedVectorSimilaritySearch_ } = require('../features/high_speed_vector_similarity_search_');

class HighSpeedVectorSimilaritySearch_Controller {
  constructor(config = {}) {
    this.service = new HighSpeedVectorSimilaritySearch_(config);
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

module.exports = { HighSpeedVectorSimilaritySearch_Controller };
