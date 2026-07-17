const express = require("express");
const router = express.Router();

const {
  getNotifications,
  markAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

// All notification routes require login
router.use(protect);

// Get all notifications
router.get("/", getNotifications);

// Mark notification as read
router.put("/:id", markAsRead);

// Delete notification
router.delete("/:id", deleteNotification);

module.exports = router;