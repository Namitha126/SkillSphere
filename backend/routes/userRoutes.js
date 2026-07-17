const express = require('express');
const router = express.Router();
const { getUserById, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// 1. IMPORTANT: Routes with specific paths (like /profile) must come 
// BEFORE parameterized routes (like /:id) to prevent matching conflicts.
router.put('/profile', protect, updateUserProfile);

// 2. Fetch specific user profile by ID
router.get('/:id', getUserById);

module.exports = router;