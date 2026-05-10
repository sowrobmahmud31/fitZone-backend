// ========================================
// controllers/productController.js
//
// Product এর সব কাজ এখানে:
// দেখা, যোগ করা, আপডেট, মুছা
// ========================================

const Product = require('../models/Product')

// ─── সব Product দেখাও ───────────────────
// GET /api/products
const getProducts = async (req, res) => {
  try {
    // URL থেকে filter নাও
    // উদাহরণ: /api/products?category=Dumbbells&brand=Nike
    const { category, brand, minPrice, maxPrice } = req.query

    let filter = {} // খালি filter দিয়ে শুরু

    if (category) filter.category = category
    if (brand)    filter.brand    = brand
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    const products = await Product.find(filter)
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── একটা Product দেখাও ─────────────────
// GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product পাওয়া যায়নি!' })
    }

    res.json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── নতুন Product যোগ করো (Admin) ───────
// POST /api/products
const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({
      message: 'Product যোগ হয়েছে!',
      product,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── Product আপডেট করো (Admin) ──────────
// PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // আপডেটের পর নতুন data দেখাও
    )

    if (!product) {
      return res.status(404).json({ message: 'Product পাওয়া যায়নি!' })
    }

    res.json({ message: 'Product আপডেট হয়েছে!', product })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── Product মুছো (Admin) ────────────────
// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product পাওয়া যায়নি!' })
    }

    res.json({ message: 'Product মুছা হয়েছে!' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
}
