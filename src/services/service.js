const User = require('../models/UserModel');

// Get all users
exports.getAllUsers = async () => {
  return await User.find();
};

// Get one user
exports.getUserById = async (id) => {
  return await User.findById(id);
};

// Create new user
exports.createUser = async (data) => {
  const user = new User(data);
  return await user.save();
};

// Update user
exports.updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};

// Delete user
exports.deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};
