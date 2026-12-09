/**
 * Automated Test Suite for Day 24: Interactive Web UI: Personalized Storefront & Dynamic Product Shelves
 */
const assert = require('assert');
const { InteractiveWebUiPersonalizedStor } = require('../src/features/interactive_web_ui_personalized_stor');
const { InteractiveWebUiPersonalizedStorController } = require('../src/controllers/interactive_web_ui_personalized_storController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/interactive_web_ui_personalized_storUtils');

async function runTest() {
  console.log('🧪 Testing InteractiveWebUiPersonalizedStor...');
  const service = new InteractiveWebUiPersonalizedStor();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 24);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new InteractiveWebUiPersonalizedStorController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ InteractiveWebUiPersonalizedStor passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
