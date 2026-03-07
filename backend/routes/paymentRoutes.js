const express = require('express');
const router = express.Router();
const { createIntent } = require('../controllers/paymentController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/create-intent', protect, createIntent);

module.exports = router;
