const mongoose = require('mongoose');

const coordinatorCaseSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true, unique: true },
    organ: { type: String, required: true },
    route: { type: String, required: true },
    matchPercentage: { type: Number, required: true },
    statusChip: { type: String, required: true },
    viabilityText: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CoordinatorCase', coordinatorCaseSchema);
