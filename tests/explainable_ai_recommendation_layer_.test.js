/**
 * Automated Test Suite for Day 19: Explainable AI Recommendation Layer ('Why Recommended for You')
 */
const assert = require('assert');
const { ExplainableAiRecommendationLayer_ } = require('../src/features/explainable_ai_recommendation_layer_');
const { ExplainableAiRecommendationLayer_Controller } = require('../src/controllers/explainable_ai_recommendation_layer_Controller');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/explainable_ai_recommendation_layer_Utils');

async function runTest() {
  console.log('🧪 Testing ExplainableAiRecommendationLayer_...');
  const service = new ExplainableAiRecommendationLayer_();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 19);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new ExplainableAiRecommendationLayer_Controller();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ ExplainableAiRecommendationLayer_ passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
