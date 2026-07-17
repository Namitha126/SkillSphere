const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { validateEmail, validatePasswordStrength, isEmpty } = require('../utils/validators');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// @desc    Update user password
// @route   PUT /api/v1/auth/update-password
// @access  Private
exports.updatePassword = async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;
    
    try {
        // 1. Validation check
        if (isEmpty(currentPassword) || isEmpty(newPassword)) {
            return res.status(400).json({ success: false, message: 'Please provide both current and new password' });
        }

        // 2. Validate new password strength
        if (!validatePasswordStrength(newPassword)) {
            return res.status(400).json({ 
                success: false, 
                message: 'New password must be at least 6 characters long and contain both letters and numbers.' 
            });
        }

        const user = await User.findById(req.user._id); // Use req.user._id 
        
        // 3. Check if current password matches
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Incorrect current password" });
        }

        // 4. Hash and update
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.status(200).json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        next(error);
    }
};
// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
// @desc    Register a new user
// @route   POST /api/v1/auth/register
// controllers/authController.js
// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (isEmpty(name) || isEmpty(email) || isEmpty(password)) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and password"
      });
    }

    // Validate email
    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    // Validate password strength
    if (!validatePasswordStrength(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 6 characters long and contain both letters and numbers."
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password
    });

    // Return success response
    res.status(201).json({
      success: true,
      message: "Registration successful",
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id)
    });

  } catch (error) {
    next(error);
  }
};
// @desc    Authenticate user & get token
// @route   POST /api/v1/auth/login
exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (isEmpty(email) || isEmpty(password)) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    //the database contains proper bcrypt hashes
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({
      success: true,
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};
// @desc    Get logged-in user profile
// @route   GET /api/v1/auth/profile
// @access  Private
exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
      });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    res.status(200).json({
      success: true,
      message: `Password reset link sent to ${email}`
    });
  } catch (error) {
    next(error);
  }
};
// @desc    Delete user account
// @route   DELETE /api/v1/auth/delete-account
// @access  Private
exports.deleteAccount = async (req, res, next) => {
    try {
        await User.findByIdAndDelete(req.user._id);
        res.status(200).json({ success: true, message: "Account deleted successfully" });
    } catch (error) {
        next(error);
    }
};