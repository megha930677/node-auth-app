// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // 🧩 Connect to MongoDB using .env value
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1); // Exit process if DB fails
  }
};

module.exports = connectDB;
