// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { jwtDecode } = require('jwt-decode'); // Updated import

exports.register = async (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile
    });

    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });

    // Send response
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ msg: 'Server error during registration' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: 'Invalid credentials' });

    // Extended token expiration to 2 hours
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { 
      expiresIn: '2h' 
    });
    
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.googleSignup = async (req, res) => {
  try {
    const { credential } = req.body;
    
    // Updated decode method
    const decoded = jwtDecode(credential);
    const { name, email, sub: googleId } = decoded;

    // Check if user exists
    let user = await User.findOne({ email });
    
    if (user) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });
      return res.json({ token, user });
    }

    // Create new user if doesn't exist
    user = await User.create({
      name,
      email,
      googleId,
      // Set a random password since it's required by schema but won't be used
      password: Math.random().toString(36).slice(-8) + googleId
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });
    res.status(201).json({ token, user });
  } catch (err) {
    console.error('Google Signup Error:', err);
    res.status(500).json({ msg: 'Google signup failed: ' + err.message });
  }
};
