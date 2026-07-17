const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  // The user who receives the notification
  recipient: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  // The user who triggered the notification (e.g., the person who sent the request)
  sender: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  // The type of notification (e.g., 'request_received', 'request_accepted', 'message')
  type: { 
    type: String, 
    required: true,
    enum: ['request_received', 'request_accepted', 'request_rejected', 'general']
  },
  // The content of the notification
  message: { 
    type: String, 
    required: true 
  },
  // Link to the request for easy navigation
  relatedRequest: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Request' 
  },
  // Track read status
  isRead: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true });

// Indexing for faster retrieval
notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);