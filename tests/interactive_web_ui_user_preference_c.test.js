/**
 * Automated Test Suite for Day 25: Interactive Web UI: User Preference Center & Purchase History Timeline
 */
const assert = require('assert');
const { InteractiveWebUiUserPreferenceC } = require('../src/features/interactive_web_ui_user_preference_c');
const { InteractiveWebUiUserPreferenceCController } = require('../src/controllers/interactive_web_ui_user_preference_cController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/interactive_web_ui_user_preference_cUtils');

async function runTest() {
  console.log('🧪 Testing InteractiveWebUiUserPreferenceC...');
  const service = new InteractiveWebUiUserPreferenceC();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 25);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new InteractiveWebUiUserPreferenceCController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ InteractiveWebUiUserPreferenceC passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
