// ========================================
// models/User.js
// MongoDB তে User এর data কেমন হবে
// সেটা এখানে define করা হয়
// ========================================

const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // অবশ্যই দিতে হবে
    },
    email: {
      type: String,
      required: true,
      unique: true, // একই email দুইবার হবে না
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin'], // শুধু এই দুটো value হবে
      default: 'user',         // default হবে 'user'
    },
    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product', // Product model এর সাথে link
      },
    ],
  },
  {
    timestamps: true, // createdAt, updatedAt auto add হবে
  }
)

module.exports = mongoose.model('User', userSchema)
