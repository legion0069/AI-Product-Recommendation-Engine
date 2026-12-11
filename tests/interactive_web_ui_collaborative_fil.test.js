/**
 * Automated Test Suite for Day 26: Interactive Web UI: Collaborative Filtering Live Visualizer & Similarity Graph
 */
const assert = require('assert');
const { InteractiveWebUiCollaborativeFil } = require('../src/features/interactive_web_ui_collaborative_fil');
const { InteractiveWebUiCollaborativeFilController } = require('../src/controllers/interactive_web_ui_collaborative_filController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/interactive_web_ui_collaborative_filUtils');

async function runTest() {
  console.log('🧪 Testing InteractiveWebUiCollaborativeFil...');
  const service = new InteractiveWebUiCollaborativeFil();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 26);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new InteractiveWebUiCollaborativeFilController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ InteractiveWebUiCollaborativeFil passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
