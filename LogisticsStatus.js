const mongoose = require('mongoose');

const logisticsStatusSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true },
    greenCorridor: { type: String },
    greenCorridorSub: { type: String },
    airAmbulance: { type: String },
    airAmbulanceSub: { type: String },
    eta: { type: String },
    etaSub: { type: String },
    policeEscort: { type: String },
    policeEscortSub: { type: String },
    hospitalOt: { type: String },
    hospitalOtSub: { type: String },
    organViability: { type: String },
    organViabilitySub: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LogisticsStatus', logisticsStatusSchema);
