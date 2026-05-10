// ========================================
// controllers/authController.js
//
// Controller মানে হলো — আসল কাজ এখানে হয়
// Route থেকে call আসে, এখানে logic চলে
// ========================================

const User = require('../models/User')
const bcrypt = require('bcryptjs') // password hash করতে
const jwt = require('jsonwebtoken') // token বানাতে

// ─── Token বানানোর helper function ──────
const generateToken = (id) => {
  return jwt.sign(
    { id },                      // token এ user id রাখো
    process.env.JWT_SECRET,      // secret key দিয়ে sign করো
    { expiresIn: '7d' }          // ৭ দিন পর expire হবে
  )
}

// ─── REGISTER ───────────────────────────
// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // ১. Email আগে থেকে আছে কিনা চেক করো
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists!' })
    }

    // ২. Password hash করো (plain text রাখা unsafe)
    const hashedPassword = await bcrypt.hash(password, 10)

    // ৩. নতুন user বানাও
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    // ৪. Token বানাও ও পাঠাও
    res.status(201).json({
      message: 'Registration সফল!',
      token: generateToken(user._id),
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ─── LOGIN ───────────────────────────────
// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // ১. User খোঁজো
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'Email বা Password ভুল!' })
    }

    // ২. Password মিলাও
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Email বা Password ভুল!' })
    }

    // ৩. Token বানাও ও পাঠাও
    res.json({
      message: 'Login সফল!',
      token: generateToken(user._id),
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { register, login }
