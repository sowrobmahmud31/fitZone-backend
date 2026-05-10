// ========================================
// controllers/orderController.js
//
// Order এর সব কাজ এখানে:
// order দেওয়া, দেখা, status আপডেট
// ========================================

const Order = require('../models/Order')
const Product = require('../models/Product')

// ─── নতুন Order দাও ─────────────────────
// POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body

    // ১. প্রতিটা product এর price হিসাব করো
    let totalPrice = 0
    for (const item of items) {
      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(404).json({ message: 'Product পাওয়া যায়নি!' })
      }

      // Stock আছে কিনা চেক করো
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `${product.name} এর stock কম!`
        })
      }

      totalPrice += product.price * item.quantity

      // Stock কমাও
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity } // stock থেকে quantity বাদ দাও
      })
    }

    // ২. Order বানাও
    const order = await Order.create({
      userId: req.user._id, // login করা user এর id
      items,
      totalPrice,
      shippingAddress,
    })

    res.status(201).json({
      message: 'Order দেওয়া হয়েছে!',
      order,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── আমার Orders দেখাও ──────────────────
// GET /api/orders/user
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('items.productId', 'name price images') // product details আনো
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── সব Orders দেখাও (Admin) ────────────
// GET /api/orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')             // user details আনো
      .populate('items.productId', 'name price')    // product details আনো
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── Order Status আপডেট করো (Admin) ─────
// PUT /api/orders/:id
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order পাওয়া যায়নি!' })
    }

    res.json({ message: 'Status আপডেট হয়েছে!', order })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
}
