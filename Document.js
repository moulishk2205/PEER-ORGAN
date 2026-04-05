const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['REQUIRED', 'UPLOADED', 'VERIFIED'], default: 'REQUIRED' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Document', documentSchema);
