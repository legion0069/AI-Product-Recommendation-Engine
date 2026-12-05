/**
 * Automated Test Suite for Day 20: A/B Testing Framework & Multi-Armed Bandit Exploration Engine
 */
const assert = require('assert');
const { ABTestingFrameworkMultiArmedBa } = require('../src/features/a_b_testing_framework_multi_armed_ba');
const { ABTestingFrameworkMultiArmedBaController } = require('../src/controllers/a_b_testing_framework_multi_armed_baController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/a_b_testing_framework_multi_armed_baUtils');

async function runTest() {
  console.log('🧪 Testing ABTestingFrameworkMultiArmedBa...');
  const service = new ABTestingFrameworkMultiArmedBa();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 20);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new ABTestingFrameworkMultiArmedBaController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ ABTestingFrameworkMultiArmedBa passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
