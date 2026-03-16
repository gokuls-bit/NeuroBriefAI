const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  version: { type: Number, default: 1 },
  template: { type: String, default: 'MinimalPro' },
  personalInfo: {
    name: String,
    email: String,
    phone: String,
    location: String,
    linkedin: String,
    github: String,
    portfolio: String
  },
  summary: String,
  skills: [String],
  experience: [{
    company: String,
    role: String,
    duration: String,
    bullets: [String]
  }],
  projects: [{
    name: String,
    description: String,
    techStack: [String],
    link: String
  }],
  education: [{
    institution: String,
    degree: String,
    year: String,
    gpa: String
  }],
  certifications: [String],
  atsScore: { type: Number, default: 0 },
  aiGeneratedContent: String,
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
