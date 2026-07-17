const User = require('../models/User');

// @desc    Get user profile data by ID (Public/Private)
// @route   GET /api/v1/users/:id
// @access  Public

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Map DB fields to match your Frontend state structure
    res.json({
      ...user._doc, // Include all existing fields
      about: user.bio,
      teachSkills: user.skillsOffered,
      learnSkills: user.skillsDesired
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile details (Bio, Skills details)
// @route   PUT /api/v1/users/profile
// @access  Private
// @desc    Update user profile details
// @route   PUT /api/v1/users/profile
// @access  Private
// controllers/userController.js
exports.updateUserProfile = async (req, res, next) => {
  try {
    // 1. Check if user exists in the request (provided by protect middleware)
    if (!req.user) {
      return res.status(401).json({ success: false, message: "No user found in request. Check your Auth Middleware." });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found in database' });
    }

    // 2. Map data
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.bio = req.body.about || user.bio;
    user.skillsOffered = req.body.teachSkills || user.skillsOffered;
    user.skillsDesired = req.body.learnSkills || user.skillsDesired;
    user.phone = req.body.phone || user.phone;
    user.city = req.body.city || user.city;

    // 3. Save
    await user.save();

    res.json({ success: true, data: user });
  } catch (error) {
    // This logs the actual cause of the 500 error to your server terminal
    console.error("DETAILED SERVER ERROR:", error);
    res.status(500).json({ success: false, message: error.message, stack: error.stack });
  }
};