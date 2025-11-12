const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');

exports.register = async (data) => {
  const userExists = await User.findOne({ email: data.email });
  if (userExists) throw new Error('User already exists');

  const user = await User.create(data);
  const token = generateToken(user._id);
  return { user, token };
};

exports.login = async (data) => {
  const user = await User.findOne({ email: data.email });
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await user.matchPassword(data.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = generateToken(user._id);
  return { user, token };
};

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};
