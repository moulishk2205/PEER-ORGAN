const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true },
    type: { type: String, required: true },
    text: { type: String, required: true },
    timeLabel: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
