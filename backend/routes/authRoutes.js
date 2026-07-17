
const express = require('express');
const router = express.Router();
const { 
    registerUser, 
    loginUser, 
    getUserProfile, 
    updatePassword,
    deleteAccount,
     forgotPassword // Add this import
} = require('../controllers/authController.js');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/v1/auth/register
router.post('/register', registerUser);

// @route   POST /api/v1/auth/login
router.post('/login', loginUser);

// @route   GET /api/v1/auth/profile
// Protected by our JWT middleware layer
router.get('/profile', protect, getUserProfile);

// @route   PUT /api/v1/auth/update-password
// Protected by our JWT middleware layer
router.put('/update-password', protect, updatePassword);
router.delete('/delete-account', protect, deleteAccount);
router.post("/forgot-password", forgotPassword);
module.exports = router;