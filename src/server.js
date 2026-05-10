// ========================================
// server.js — এটা পুরো backend এর শুরু
// সব কিছু এখান থেকে চালু হয়
// ========================================

const express = require('express')   // Express import করলাম
const mongoose = require('mongoose') // MongoDB এর জন্য
const cors = require('cors')         // React এর সাথে কথা বলতে
require('dotenv').config()           // .env file পড়তে

const app = express() // Express app বানালাম

// ========================================
// MIDDLEWARE — প্রতিটা request আসলে
// এগুলো আগে কাজ করে
// ========================================
app.use(cors())          // React (port 3000) থেকে request allow
app.use(express.json())  // JSON data বুঝতে পারবে

// ========================================
// ROUTES — কোন URL এ কী হবে
// ========================================
app.use('/api/auth',     require('./routes/authRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/orders',   require('./routes/orderRoutes'))
app.use('/api/users',    require('./routes/userRoutes'))

// ========================================
// TEST ROUTE — server চলছে কিনা দেখতে
// ========================================
app.get('/', (req, res) => {
  res.json({ message: '✅ FitZone Server চলছে!' })
})

// ========================================
// MONGODB CONNECT + SERVER START
// ========================================
const PORT = process.env.PORT || 5000

mongoose
  .connect(
    "mongodb+srv://fitzoneuser:fitzonepass123@cluster0.3po6ngr.mongodb.net/fitzone_db?appName=Cluster0",
  )
  .then(() => {
    console.log("✅ MongoDB Connected!");
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ MongoDB Error:", err.message);
  });
