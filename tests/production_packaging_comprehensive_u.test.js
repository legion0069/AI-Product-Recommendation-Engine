/**
 * Automated Test Suite for Day 30: Production Packaging, Comprehensive User Guide & v1.0.0 Release
 */
const assert = require('assert');
const { ProductionPackagingComprehensiveU } = require('../src/features/production_packaging_comprehensive_u');
const { ProductionPackagingComprehensiveUController } = require('../src/controllers/production_packaging_comprehensive_uController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/production_packaging_comprehensive_uUtils');

async function runTest() {
  console.log('🧪 Testing ProductionPackagingComprehensiveU...');
  const service = new ProductionPackagingComprehensiveU();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 30);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new ProductionPackagingComprehensiveUController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ ProductionPackagingComprehensiveU passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
