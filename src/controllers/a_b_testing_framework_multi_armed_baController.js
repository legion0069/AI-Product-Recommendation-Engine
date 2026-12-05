/**
 * AI Product Recommendation Engine - Controller Handler for Day 20
 * Capability: A/B Testing Framework & Multi-Armed Bandit Exploration Engine
 */
const { ABTestingFrameworkMultiArmedBa } = require('../features/a_b_testing_framework_multi_armed_ba');

class ABTestingFrameworkMultiArmedBaController {
  constructor(config = {}) {
    this.service = new ABTestingFrameworkMultiArmedBa(config);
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

module.exports = { ABTestingFrameworkMultiArmedBaController };
