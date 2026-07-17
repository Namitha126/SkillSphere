// routes/wishlistRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware'); // assuming you use auth
const { addToWishlist } = require('../controllers/wishlistController');

router.post('/', protect, addToWishlist);
module.exports = router;
