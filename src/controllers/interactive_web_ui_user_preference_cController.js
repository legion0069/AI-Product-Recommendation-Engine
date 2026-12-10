/**
 * AI Product Recommendation Engine - Controller Handler for Day 25
 * Capability: Interactive Web UI: User Preference Center & Purchase History Timeline
 */
const { InteractiveWebUiUserPreferenceC } = require('../features/interactive_web_ui_user_preference_c');

class InteractiveWebUiUserPreferenceCController {
  constructor(config = {}) {
    this.service = new InteractiveWebUiUserPreferenceC(config);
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

module.exports = { InteractiveWebUiUserPreferenceCController };
