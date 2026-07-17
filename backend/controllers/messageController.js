const Message = require('../models/Message');

exports.sendMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const newMessage = await Message.create({ name, email, subject, message });
    
    res.status(201).json({ success: true, data: newMessage });
  } catch (error) {
    next(error);
  }
};
exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};