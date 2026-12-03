/**
 * AI Product Recommendation Engine - Controller Handler for Day 18
 * Capability: Recommendation Evaluation Suite (Precision@K, Recall@K, MAP & NDCG)
 */
const { RecommendationEvaluationSuitePrec } = require('../features/recommendation_evaluation_suite_prec');

class RecommendationEvaluationSuitePrecController {
  constructor(config = {}) {
    this.service = new RecommendationEvaluationSuitePrec(config);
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

module.exports = { RecommendationEvaluationSuitePrecController };
