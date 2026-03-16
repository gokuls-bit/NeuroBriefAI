const express = require('express');
const router = express.Router();
const {
  generateResume,
  getAtsScore,
  matchJob,
  improveResume,
  improveBullet
} = require('../controllers/ai.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/generate', generateResume);
router.post('/ats-score', getAtsScore);
router.post('/job-match', matchJob);
router.post('/improve', improveResume);
router.post('/improve-bullet', improveBullet);

module.exports = router;
