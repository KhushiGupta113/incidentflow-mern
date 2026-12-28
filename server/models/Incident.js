const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      default: 'open',
      trim: true,
    },
    severity: {
      type: String,
      required: true,
      trim: true,
    },
    assignee: {
      type: String,
      trim: true,
    },
    rootCauseNotes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);
