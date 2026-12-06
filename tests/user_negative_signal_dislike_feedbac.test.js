/**
 * Automated Test Suite for Day 21: User Negative Signal & Dislike Feedback Loop Processor
 */
const assert = require('assert');
const { UserNegativeSignalDislikeFeedbac } = require('../src/features/user_negative_signal_dislike_feedbac');
const { UserNegativeSignalDislikeFeedbacController } = require('../src/controllers/user_negative_signal_dislike_feedbacController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/user_negative_signal_dislike_feedbacUtils');

async function runTest() {
  console.log('🧪 Testing UserNegativeSignalDislikeFeedbac...');
  const service = new UserNegativeSignalDislikeFeedbac();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 21);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new UserNegativeSignalDislikeFeedbacController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ UserNegativeSignalDislikeFeedbac passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
