/**
 * Automated Test Suite for Day 29: Data Privacy Compliance, Anonymization & High-Throughput Cache Layer
 */
const assert = require('assert');
const { DataPrivacyComplianceAnonymizatio } = require('../src/features/data_privacy_compliance_anonymizatio');
const { DataPrivacyComplianceAnonymizatioController } = require('../src/controllers/data_privacy_compliance_anonymizatioController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/data_privacy_compliance_anonymizatioUtils');

async function runTest() {
  console.log('🧪 Testing DataPrivacyComplianceAnonymizatio...');
  const service = new DataPrivacyComplianceAnonymizatio();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 29);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new DataPrivacyComplianceAnonymizatioController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ DataPrivacyComplianceAnonymizatio passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
