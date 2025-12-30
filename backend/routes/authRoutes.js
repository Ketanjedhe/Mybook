// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, googleSignup } = require('../controllers/authController');

// Use proper route paths without full URLs
router.post('/register', register);
router.post('/login', login);
router.post('/google-signup', googleSignup);

module.exports = router;
