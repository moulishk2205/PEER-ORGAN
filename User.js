const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String },
    emailOrMobile: { type: String, required: true, unique: true },
    role: { type: String, enum: ['DONOR', 'RECIPIENT', 'COORDINATOR'], required: true },
    aadhaarNumber: { type: String },
    abhaId: { type: String },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
