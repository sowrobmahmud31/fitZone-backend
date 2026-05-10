// ========================================
// models/Product.js
// MongoDB তে Product এর data কেমন হবে
// ========================================

const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      
    },
    price: {
      type: Number,
      required: true,
    },
    weight: {
      type: Number, 
    },
    material: {
      type: String,
    },
    stock: {
      type: Number,
      required: true,
      default: 0, // default 0 থাকবে
    },
    images: [String], // অনেকগুলো image URL রাখা যাবে
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Product', productSchema)
