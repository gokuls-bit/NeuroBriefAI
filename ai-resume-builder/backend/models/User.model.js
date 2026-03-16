const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: String,
  githubId: String,
  avatar: String,
  resumes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resume' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
