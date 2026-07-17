const express = require('express');
const router = express.Router();
const { sendMessage, getMessages } = require('../controllers/messageController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
router.post('/', sendMessage);
router.get('/', protect, authorizeRoles('admin'), getMessages);
module.exports = router;