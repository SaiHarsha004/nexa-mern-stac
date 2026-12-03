const express = require('express');
const router = express.Router();
const {
  addOrderItems,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderStatus,
  getDashboardStats,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .post(protect, addOrderItems)
  .get(protect, authorize('admin', 'manager'), getOrders);

router.route('/stats').get(protect, authorize('admin', 'manager'), getDashboardStats);
router.route('/myorders').get(protect, getMyOrders);

router.route('/:id').get(protect, getOrderById);
router.route('/:id/status').put(protect, authorize('admin', 'manager'), updateOrderStatus);

module.exports = router;
