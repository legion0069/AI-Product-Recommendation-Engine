/**
 * Automated Test Suite for Day 22: High-Speed Vector Similarity Search & Index Optimization
 */
const assert = require('assert');
const { HighSpeedVectorSimilaritySearch_ } = require('../src/features/high_speed_vector_similarity_search_');
const { HighSpeedVectorSimilaritySearch_Controller } = require('../src/controllers/high_speed_vector_similarity_search_Controller');
const { cosineSimilarity, normalizeRatings } = require('../src/utils/high_speed_vector_similarity_search_Utils');

async function runTest() {
  console.log('🧪 Testing HighSpeedVectorSimilaritySearch_...');
  const service = new HighSpeedVectorSimilaritySearch_();
  const output = await service.computeRecommendations({ id: 'u1' }, [{ id: 'p1', name: 'Item 1' }]);
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 22);
  assert.strictEqual(output.recommendations.length, 1);

  const controller = new HighSpeedVectorSimilaritySearch_Controller();
  const res = await controller.handleRequest({ user: { id: 'u1' }, catalog: [{ id: 'p1' }] });
  assert.strictEqual(res.statusCode, 200);

  const sim = cosineSimilarity([1, 2, 3], [1, 2, 3]);
  assert.strictEqual(Math.round(sim), 1);
  console.log('✅ HighSpeedVectorSimilaritySearch_ passed all verification checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
