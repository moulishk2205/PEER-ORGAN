const mongoose = require('mongoose');

const organMatchSchema = new mongoose.Schema(
  {
    recipientCase: { type: mongoose.Schema.Types.ObjectId, ref: 'RecipientCase', required: true },
    percentage: { type: Number, required: true },
    organ: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    distanceKm: { type: Number },
    hlaScore: { type: Number },
    badge: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('OrganMatch', organMatchSchema);
