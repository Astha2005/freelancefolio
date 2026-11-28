const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]{3,40}$/ },
  headline: { type: String, trim: true, maxlength: 160, default: '' },
  bio: { type: String, trim: true, maxlength: 2000, default: '' },
  profileImage: { type: String, trim: true, default: '' },
  location: { type: String, trim: true, maxlength: 120, default: '' },
  skills: [{ type: String, trim: true, maxlength: 50 }],
  education: [{ institution: String, degree: String, startYear: String, endYear: String }],
  experience: [{ company: String, role: String, startDate: String, endDate: String, description: String }],
  contactEmail: { type: String, trim: true, lowercase: true, default: '' },
  socialLinks: {
    website: { type: String, default: '' },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' }
  },
  published: { type: Boolean, default: false }
}, { timestamps: true });

portfolioSchema.index({ published: 1, username: 1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
