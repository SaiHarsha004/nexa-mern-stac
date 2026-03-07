const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
  bulkUploadProducts,
} = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { upload } = require('../services/imageService');
const multer = require('multer');

// Memory storage for CSV parsing
const uploadMem = multer({ storage: multer.memoryStorage() });

router.route('/')
  .get(getProducts)
  .post(protect, authorize('admin', 'manager'), createProduct);

router.post('/upload', protect, authorize('admin', 'manager'), upload.single('image'), uploadProductImage);
router.post('/bulk-upload', protect, authorize('admin', 'manager'), uploadMem.single('file'), bulkUploadProducts);

router.route('/:id')
  .get(getProductById)
  .put(protect, authorize('admin', 'manager'), updateProduct)
  .delete(protect, authorize('admin', 'manager'), deleteProduct);

module.exports = router;
