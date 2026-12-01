/**
 * Automated Test Suite for Day 16: Market Basket Analysis & Frequently Bought Together (Apriori Engine)
 */
const assert = require('assert');
const { MarketBasketAnalysisFrequentlyBo } = require('../src/features/market_basket_analysis_frequently_bo');
const { MarketBasketAnalysisFrequentlyBoController } = require('../src/controllers/market_basket_analysis_frequently_boController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/market_basket_analysis_frequently_boUtils');

async function runTest() {
  console.log('🧪 Testing MarketBasketAnalysisFrequentlyBo...');
  const service = new MarketBasketAnalysisFrequentlyBo();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 16);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new MarketBasketAnalysisFrequentlyBoController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ MarketBasketAnalysisFrequentlyBo passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
