/**
 * AI Product Recommendation Engine - Controller Handler for Day 14
 * Capability: Dynamic Re-Ranking, Novelty Boost & Filter-Bubble Mitigator
 */
const { DynamicReRankingNoveltyBoostFil } = require('../features/dynamic_re_ranking_novelty_boost_fil');

class DynamicReRankingNoveltyBoostFilController {
  constructor(config = {}) {
    this.service = new DynamicReRankingNoveltyBoostFil(config);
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

module.exports = { DynamicReRankingNoveltyBoostFilController };
