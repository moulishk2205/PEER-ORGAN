const mongoose = require('mongoose');

const donorPledgeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    organs: [{ type: String }],
    registrationStatus: { type: String, enum: ['ACTIVE', 'REVOKED'], default: 'ACTIVE' },
    familyConsentStatus: { type: String, enum: ['PENDING', 'OBTAINED'], default: 'PENDING' },
    nottoId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DonorPledge', donorPledgeSchema);
