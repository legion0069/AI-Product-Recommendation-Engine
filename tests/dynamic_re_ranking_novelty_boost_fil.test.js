/**
 * Automated Test Suite for Day 14: Dynamic Re-Ranking, Novelty Boost & Filter-Bubble Mitigator
 */
const assert = require('assert');
const { DynamicReRankingNoveltyBoostFil } = require('../src/features/dynamic_re_ranking_novelty_boost_fil');
const { DynamicReRankingNoveltyBoostFilController } = require('../src/controllers/dynamic_re_ranking_novelty_boost_filController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/dynamic_re_ranking_novelty_boost_filUtils');

async function runTest() {
  console.log('🧪 Testing DynamicReRankingNoveltyBoostFil...');
  const service = new DynamicReRankingNoveltyBoostFil();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 14);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new DynamicReRankingNoveltyBoostFilController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ DynamicReRankingNoveltyBoostFil passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
