const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { errorHandler } = require('../middleware/errorMiddleware');
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Please add a name'] },
  email: { type: String, required: [true, 'Please add an email'], unique: true },
  password: { 
    type: String, 
    required: [true, 'Please add a password'],
    select: false // Ensures password isn't returned in API responses
  },
  role: { type: String, enum: ['user', 'instructor', 'admin'], default: 'user' },
  bio: { type: String },
  phone: { type: String },
  city: { type: String },
  skillsOffered: [{ type: String }],
  skillsDesired: [{ type: String }],
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }]
}, { timestamps: true });

// Pre-save hook to hash password
// models/User.js
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});
module.exports = mongoose.model('User', userSchema);