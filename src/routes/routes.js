const express = require('express');
const router = express.Router();

// Controllers
const authController = require('../controllers/auth.controller');
const userController = require('../controllers/UserController');

// Middlewares
const { validate } = require('../middlewares/validation.middleware');
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const upload = require('../middlewares/upload'); // ✅ Import Multer middleware

// 🔹 Auth Routes
router.post('/register', upload.single('image'), validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

// 🔹 User CRUD Routes
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', upload.single('image'), userController.createUser);
router.put('/:id', upload.single('image'), userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
