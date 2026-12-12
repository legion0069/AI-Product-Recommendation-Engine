/**
 * AI Product Recommendation Engine - Controller Handler for Day 27
 * Capability: Admin Analytics Dashboard: Click-Through Rates, Conversion Lift & Algorithm Benchmarks
 */
const { AdminAnalyticsDashboardClickThro } = require('../features/admin_analytics_dashboard_click_thro');

class AdminAnalyticsDashboardClickThroController {
  constructor(config = {}) {
    this.service = new AdminAnalyticsDashboardClickThro(config);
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

module.exports = { AdminAnalyticsDashboardClickThroController };
