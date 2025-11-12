const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');

exports.register = async (data) => {
  const { name, email, password, image } = data;

  // 🧩 Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) throw new Error('User already exists');

  // 🧩 Create user
  const user = await User.create({ name, email, password, image });

  // 🧩 Generate token
  const token = generateToken(user._id);

  return { user, token };
};

exports.login = async (data) => {
  const { email, password } = data;

  // 🧩 Find user by email
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');

  // 🧩 Validate password
  const isMatch = await user.matchPassword(password);
  if (!isMatch) throw new Error('Invalid credentials');

  // 🧩 Generate token
  const token = generateToken(user._id);

  return { user, token };
};

// 🔐 Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};
