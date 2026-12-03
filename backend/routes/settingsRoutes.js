const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controllers/settingsController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getSettings)
  .put(protect, authorize('admin', 'manager'), updateSettings);

module.exports = router;
