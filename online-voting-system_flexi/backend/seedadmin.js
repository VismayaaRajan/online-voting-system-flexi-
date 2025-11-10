require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./config/db');

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  const email = 'admin@example.com';
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin already exists:', email);
    process.exit();
  }
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash('Admin@123', salt);
  const admin = await User.create({ name: 'Admin', email, password: hashed, role: 'admin' });
  console.log('Admin created:', admin.email, 'password: Admin@123');
  process.exit();
};

run();
