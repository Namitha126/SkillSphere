const express = require('express');
const router = express.Router();
const { createRequest, getRequests, updateRequestStatus,cancelRequest} = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');

// All request routes require a valid logged-in user session
router.use(protect);

// --- Base Request Routes ---
router.route('/')
  .get(getRequests)
  .post(createRequest);

// 🚀 FIXED ORDER: Specific routes MUST come before parameterized routes (/:id)
router.get('/notifications', async (req, res) => {
  try {
    // Placeholder - replace with your actual model query logic
    res.status(200).json({ success: true, count: 0, data: [] }); 
  } catch (error) {
    res.status(500).json({ success: false, message: "Error loading notifications", error: error.message });
  }
});
router.delete("/:id", protect, cancelRequest);
router.route('/:id')
  .put(updateRequestStatus);

module.exports = router;