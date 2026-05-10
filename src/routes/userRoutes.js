// ========================================
// routes/userRoutes.js
// ========================================

const express = require('express')
const router = express.Router()
const { getAllUsers, updateWishlist } = require('../controllers/userController')
const { protect, adminOnly } = require('../middlewares/authMiddleware')

// GET /api/users            → শুধু Admin দেখবে
router.get('/', protect, adminOnly, getAllUsers)

// PUT /api/users/wishlist   → Login করা user wishlist update করবে
router.put('/wishlist', protect, updateWishlist)

module.exports = router
