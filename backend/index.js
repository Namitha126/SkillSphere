const express = require('express');
const cors = require('cors');
const router = express.Router();
const mongoose = require('mongoose');
require('dotenv').config();
const { errorHandler } = require('./middleware/errorMiddleware');
const notificationRoutes = require("./routes/notificationRoutes");
const wishlistRoutes = require('./routes/wishlistRoutes');
const discussionRoutes = require("./routes/discussionRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected cleanly...'))
  .catch((err) => console.error('DB Connection Error: ', err.message));

// Route Mounting
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/skills', require('./routes/skillRoutes'));
app.use('/api/v1/requests', require('./routes/requestRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));


app.use('/api/v1/contact', require('./routes/contactRoutes'));
app.use('/api/v1/wishlist', wishlistRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the SkillSphere Backend API Engine!",
    status: "Healthy and listening cleanly"
  });
});
app.use(errorHandler);
app.use("/api/v1/discussions", discussionRoutes);
// Global Server Initialization
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server optimized and running on port http://localhost:${PORT}`);
}); 