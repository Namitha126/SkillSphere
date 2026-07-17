const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      
      // If user is not found, return 401
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'User not found' });
      }
      
      return next(); // Proceed to controller
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  // Explicitly return here to stop execution
  return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Role ${req.user ? req.user.role : 'Guest'} is not authorized to access this route` 
      });
    }
    next();
  };
};

// Update your module.exports
module.exports = { protect, authorizeRoles };