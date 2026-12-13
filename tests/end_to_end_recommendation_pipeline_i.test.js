/**
 * Automated Test Suite for Day 28: End-to-End Recommendation Pipeline Integration & Stress Testing
 */
const assert = require('assert');
const { EndToEndRecommendationPipelineI } = require('../src/features/end_to_end_recommendation_pipeline_i');
const { EndToEndRecommendationPipelineIController } = require('../src/controllers/end_to_end_recommendation_pipeline_iController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/end_to_end_recommendation_pipeline_iUtils');

async function runTest() {
  console.log('🧪 Testing EndToEndRecommendationPipelineI...');
  const service = new EndToEndRecommendationPipelineI();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 28);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new EndToEndRecommendationPipelineIController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ EndToEndRecommendationPipelineI passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
