/**
 * Automated Test Suite for Day 27: Admin Analytics Dashboard: Click-Through Rates, Conversion Lift & Algorithm Benchmarks
 */
const assert = require('assert');
const { AdminAnalyticsDashboardClickThro } = require('../src/features/admin_analytics_dashboard_click_thro');
const { AdminAnalyticsDashboardClickThroController } = require('../src/controllers/admin_analytics_dashboard_click_throController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/admin_analytics_dashboard_click_throUtils');

async function runTest() {
  console.log('🧪 Testing AdminAnalyticsDashboardClickThro...');
  const service = new AdminAnalyticsDashboardClickThro();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 27);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new AdminAnalyticsDashboardClickThroController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ AdminAnalyticsDashboardClickThro passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
