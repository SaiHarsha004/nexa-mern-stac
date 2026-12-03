const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  refreshToken,
  getUserProfile,
  updateUserProfile,
  toggleWishlist,
  getUsers,
  forgotPassword,
  resetPassword
} = require('../controllers/authController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh-token', refreshToken);
router.route('/me')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);
router.post('/wishlist/:productId', protect, toggleWishlist);
router.get('/users', protect, authorize('admin', 'manager'), getUsers);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);

module.exports = router;
