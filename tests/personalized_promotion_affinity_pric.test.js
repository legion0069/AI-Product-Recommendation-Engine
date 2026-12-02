/**
 * Automated Test Suite for Day 17: Personalized Promotion Affinity & Price Sensitivity Matcher
 */
const assert = require('assert');
const { PersonalizedPromotionAffinityPric } = require('../src/features/personalized_promotion_affinity_pric');
const { PersonalizedPromotionAffinityPricController } = require('../src/controllers/personalized_promotion_affinity_pricController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/personalized_promotion_affinity_pricUtils');

async function runTest() {
  console.log('🧪 Testing PersonalizedPromotionAffinityPric...');
  const service = new PersonalizedPromotionAffinityPric();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 17);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new PersonalizedPromotionAffinityPricController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ PersonalizedPromotionAffinityPric passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
