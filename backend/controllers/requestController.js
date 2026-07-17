const Request = require("../models/Request");
const Notification = require("../models/Notification");

// @desc    Create a skill exchange request
// @route   POST /api/v1/requests
// @access  Private
exports.createRequest = async (req, res, next) => {
  try {
    const { recipientId, skillId, message } = req.body;

    if (!recipientId || !skillId || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all fields",
      });
    }

    if (recipientId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot request your own skill",
      });
    }

    // Create request
    const swapRequest = await Request.create({
      student: req.user._id,
      mentor: recipientId,
      skill: skillId,
      message,
    });

    // Create notification for mentor
    await Notification.create({
      recipient: recipientId,
      sender: req.user._id,
      type: "request_received",
      message: `${req.user.name} wants to learn from you!`,
      relatedRequest: swapRequest._id,
    });

    res.status(201).json({
      success: true,
      data: swapRequest,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all requests of logged in user
// @route   GET /api/v1/requests
// @access  Private
exports.getRequests = async (req, res, next) => {
  try {
    const requests = await Request.find({
      $or: [
        { student: req.user._id },
        { mentor: req.user._id },
      ],
    })
      .populate("student", "name email phone")
      .populate("mentor", "name email phone")
      .populate("skill", "title category");

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Accept / Reject request
// @route   PUT /api/v1/requests/:id
// @access  Private
exports.updateRequestStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const swapRequest = await Request.findById(req.params.id);

    if (!swapRequest) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    // Only mentor can update
    if (swapRequest.mentor.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    swapRequest.status = status;
    await swapRequest.save();

    // Notify student
    await Notification.create({
      recipient: swapRequest.student,
      sender: req.user._id,
      type:
        status === "accepted"
          ? "request_accepted"
          : "request_rejected",
      message: `Your request was ${status}.`,
      relatedRequest: swapRequest._id,
    });

    res.status(200).json({
      success: true,
      data: swapRequest,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel request
// @route   DELETE /api/v1/requests/:id
// @access  Private
exports.cancelRequest = async (req, res, next) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    // Only student can cancel
    if (request.student.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    await request.deleteOne();

    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
    });
  } catch (error) {
    next(error);
  }
};