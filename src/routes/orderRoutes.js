// ========================================
// routes/orderRoutes.js
// ========================================

const express = require('express')
const router = express.Router()
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController')
const { protect, adminOnly } = require('../middlewares/authMiddleware')

// POST /api/orders          → Login করা user order দিতে পারবে
router.post('/', protect, createOrder)

// GET  /api/orders/user     → আমার orders দেখবো
router.get('/user', protect, getMyOrders)

// GET  /api/orders          → Admin সব orders দেখবে
router.get('/', protect, adminOnly, getAllOrders)

// PUT  /api/orders/:id      → Admin status আপডেট করবে
router.put('/:id', protect, adminOnly, updateOrderStatus)

module.exports = router
