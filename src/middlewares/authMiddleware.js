// ========================================
// middlewares/authMiddleware.js
//
// Middleware মানে হলো — request আসলে
// আগে এটা চেক করে, তারপর controller এ যায়
//
// এখানে ২টা middleware আছে:
// 1. protect     → login করা কিনা চেক করে
// 2. adminOnly   → admin কিনা চেক করে
// ========================================

const jwt = require('jsonwebtoken')
const User = require('../models/User')

// ─── 1. Login চেক করে ───────────────────
const protect = async (req, res, next) => {
  try {
    // Header থেকে token নাও
    // Format: "Bearer eyJhbGci..."
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'Login করো আগে!' })
    }

    // Token verify করো
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // User কে req এ রাখো (পরে use করতে)
    req.user = await User.findById(decoded.id).select('-password')

    next() // পরের step এ যাও
  } catch (error) {
    res.status(401).json({ message: 'Token valid না!' })
  }
}

// ─── 2. Admin চেক করে ───────────────────
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next() // admin হলে যেতে দাও
  } else {
    res.status(403).json({ message: 'শুধু Admin পারবে!' })
  }
}

module.exports = { protect, adminOnly }
