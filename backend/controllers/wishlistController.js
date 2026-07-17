const User = require('../models/User');
const mongoose = require('mongoose');

exports.addToWishlist = async (req, res, next) => {
  try {
    // 1. Verify user exists from middleware
    if (!req.user || !req.user._id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { skillId } = req.body;

    // 2. Validate skillId format
    if (!mongoose.Types.ObjectId.isValid(skillId)) {
      return res.status(400).json({ success: false, message: "Invalid Skill ID format" });
    }

    // 3. Find user using the correct field
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // 4. Toggle Logic
    if (!user.wishlist) user.wishlist = [];
    
    const isAlreadyWishlisted = user.wishlist.includes(skillId);
    
    if (isAlreadyWishlisted) {
      user.wishlist = user.wishlist.filter(id => id.toString() !== skillId);
    } else {
      user.wishlist.push(skillId);
    }

    await user.save();
    
    res.status(200).json({ 
      success: true, 
      message: isAlreadyWishlisted ? "Removed from wishlist" : "Added to wishlist",
      wishlist: user.wishlist 
    });

  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ success: false, message: "Server error during wishlist update" });
  }
};