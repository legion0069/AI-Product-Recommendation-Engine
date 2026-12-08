/**
 * AI Product Recommendation Engine - Controller Handler for Day 23
 * Capability: REST API Routing Layer (/recommendations/user, /similar, /preferences)
 */
const { RestApiRoutingLayerRecommendatio } = require('../features/rest_api_routing_layer_recommendatio');

class RestApiRoutingLayerRecommendatioController {
  constructor(config = {}) {
    this.service = new RestApiRoutingLayerRecommendatio(config);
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

module.exports = { RestApiRoutingLayerRecommendatioController };
