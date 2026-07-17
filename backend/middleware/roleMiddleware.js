// @desc    Restrict route access to specific roles
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // 1. Ensure req.user exists (this middleware must always run AFTER your protect middleware)
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Not authorized, no user context found' 
      });
    }

    // 2. Check if the user's role is included in the permitted roles array
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden: User role '${req.user.role}' is not authorized to access this resource` 
      });
    }

    // 3. If authorized, move to the next middleware/controller
    next();
  };
};

module.exports = { authorizeRoles };