/**
 * Automated Test Suite for Day 18: Recommendation Evaluation Suite (Precision@K, Recall@K, MAP & NDCG)
 */
const assert = require('assert');
const { RecommendationEvaluationSuitePrec } = require('../src/features/recommendation_evaluation_suite_prec');
const { RecommendationEvaluationSuitePrecController } = require('../src/controllers/recommendation_evaluation_suite_precController');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/recommendation_evaluation_suite_precUtils');

async function runTest() {
  console.log('🧪 Testing RecommendationEvaluationSuitePrec...');
  const service = new RecommendationEvaluationSuitePrec();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 18);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new RecommendationEvaluationSuitePrecController();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ RecommendationEvaluationSuitePrec passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
