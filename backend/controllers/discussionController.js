const Discussion = require("../models/Discussion");

// @desc    Create a new discussion
// @route   POST /api/v1/discussions
// @access  Private
const createDiscussion = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    const discussion = await Discussion.create({
      title,
      description,
      tags,
      author: req.user._id,
    });

    res.status(201).json({
      success: true,
      discussion,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const addReply = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: "Discussion not found",
      });
    }

    discussion.replies.push({
      user: req.user.id,
      text: req.body.text,
    });

    await discussion.save();

    const updatedDiscussion = await Discussion.findById(req.params.id)
      .populate("author", "name")
      .populate("replies.user", "name");

    res.status(200).json({
      success: true,
      discussion: updatedDiscussion,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all discussions
// @route   GET /api/v1/discussions
// @access  Public
const getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
  .populate("author", "name email")
  .populate("replies.user", "name")
  .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: discussions.length,
      discussions,
    });
  } catch (error) {
  console.error("GET DISCUSSIONS ERROR:", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
};


module.exports = {
  createDiscussion,
  getDiscussions,
  addReply,
};