// ========================================
// controllers/userController.js
//
// User এর কাজ:
// সব user দেখা, wishlist manage
// ========================================

const User = require('../models/User')

// ─── সব Users দেখাও (Admin) ─────────────
// GET /api/users
const getAllUsers = async (req, res) => {
  try {
    // password বাদে সব data আনো
    const users = await User.find().select('-password')
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── Wishlist আপডেট করো ─────────────────
// PUT /api/users/wishlist
const updateWishlist = async (req, res) => {
  try {
    const { productId } = req.body
    const user = await User.findById(req.user._id)

    // ইতিমধ্যে wishlist এ আছে কিনা চেক করো
    const alreadyInWishlist = user.wishlist.includes(productId)

    if (alreadyInWishlist) {
      // থাকলে বাদ দাও
      user.wishlist = user.wishlist.filter(
        id => id.toString() !== productId
      )
    } else {
      // না থাকলে যোগ করো
      user.wishlist.push(productId)
    }

    await user.save()

    res.json({
      message: alreadyInWishlist
        ? 'Wishlist থেকে বাদ দেওয়া হয়েছে!'
        : 'Wishlist এ যোগ হয়েছে!',
      wishlist: user.wishlist,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { getAllUsers, updateWishlist }
