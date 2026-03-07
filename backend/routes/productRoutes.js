const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
} = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { upload } = require('../services/imageService');

router.route('/')
  .get(getProducts)
  .post(protect, authorize('admin', 'manager'), createProduct);

router.post('/upload', protect, authorize('admin', 'manager'), upload.single('image'), uploadProductImage);

router.route('/:id')
  .get(getProductById)
  .put(protect, authorize('admin', 'manager'), updateProduct)
  .delete(protect, authorize('admin', 'manager'), deleteProduct);

module.exports = router;
