const authService = require('../services/auth.service');

// Register user
exports.register = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : null;

    const { name, email, password } = req.body;
    const userData = { name, email, password, image };

    const { user, token } = await authService.register(userData);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        image: user.image ? `/uploads/${user.image}` : null,
      },
      token,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { user, token } = await authService.login(req.body);
    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
