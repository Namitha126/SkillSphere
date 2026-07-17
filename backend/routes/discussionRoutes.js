const express = require("express");
const router = express.Router();

const {
  createDiscussion,
  getDiscussions,
  addReply,
} = require("../controllers/discussionController");

const { protect } = require("../middleware/authMiddleware");

// Public Route - Anyone logged in can view discussions
router.get("/", protect, getDiscussions);

// Private Route - Create a discussion
router.post("/", protect, createDiscussion);
router.post("/:id/reply", protect, addReply);

module.exports = router;