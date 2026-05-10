// ========================================
// routes/productRoutes.js
//
// Route মানে হলো — কোন URL এ কী হবে
// Middleware দিয়ে protect করা হয়
// ========================================

const express = require('express')
const router = express.Router()
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController')
const { protect, adminOnly } = require('../middlewares/authMiddleware')

// GET  /api/products        → সবাই দেখতে পারবে
router.get('/', getProducts)

// GET  /api/products/:id    → সবাই দেখতে পারবে
router.get('/:id', getProductById)

// POST /api/products        → শুধু Admin পারবে
router.post('/', protect, adminOnly, createProduct)

// PUT  /api/products/:id    → শুধু Admin পারবে
router.put('/:id', protect, adminOnly, updateProduct)

// DELETE /api/products/:id  → শুধু Admin পারবে
router.delete('/:id', protect, adminOnly, deleteProduct)

module.exports = router
