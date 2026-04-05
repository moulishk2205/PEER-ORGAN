const mongoose = require('mongoose');

const recipientCaseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    caseId: { type: String, required: true, unique: true },
    organ: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    statusPills: [{ type: String }],
    viabilityWindowMinutes: { type: Number },
    viabilityExpiresAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RecipientCase', recipientCaseSchema);
