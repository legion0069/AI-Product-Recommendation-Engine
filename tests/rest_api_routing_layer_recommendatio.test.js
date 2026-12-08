/**
 * Automated Test Suite for Day 23: REST API Routing Layer (/recommendations/user, /similar, /preferences)
 */
const assert = require('assert');
const { RestApiRoutingLayerRecommendatio } = require('../src/features/rest_api_routing_layer_recommendatio');
const { RestApiRoutingLayerRecommendatioController } = require('../src/controllers/rest_api_routing_layer_recommendatioController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/rest_api_routing_layer_recommendatioUtils');

async function runTest() {
  console.log('🧪 Testing RestApiRoutingLayerRecommendatio...');
  const service = new RestApiRoutingLayerRecommendatio();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 23);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new RestApiRoutingLayerRecommendatioController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ RestApiRoutingLayerRecommendatio passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
