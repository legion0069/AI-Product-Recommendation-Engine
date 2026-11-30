/**
 * Automated Test Suite for Day 15: Context-Aware Recommendations (Temporal, Seasonal & Device Context)
 */
const assert = require('assert');
const { ContextAwareRecommendationsTempor } = require('../src/features/context_aware_recommendations_tempor');
const { ContextAwareRecommendationsTemporController } = require('../src/controllers/context_aware_recommendations_temporController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/context_aware_recommendations_temporUtils');

async function runTest() {
  console.log('🧪 Testing ContextAwareRecommendationsTempor...');
  const service = new ContextAwareRecommendationsTempor();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 15);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new ContextAwareRecommendationsTemporController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ ContextAwareRecommendationsTempor passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
