const express = require('express');
const router = express.Router();
const { exportPdf } = require('../controllers/export.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/pdf/:resumeId', protect, exportPdf);

module.exports = router;
