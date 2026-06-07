const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    classroom_id: {
      type: String,
      required: true,
      ref: 'Classroom',
      index: true,
    },
    device_id: {
      type: String,
      required: true,
      ref: 'Device',
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['device_failure', 'high_usage', 'offline', 'anomaly'],
    },
    severity: {
      type: String,
      required: true,
      enum: ['low', 'medium', 'high', 'critical'],
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    resolved: {
      type: Boolean,
      default: false,
    },
    resolved_by: {
      type: String,
      ref: 'User',
      default: null,
      index: true,
    },
    resolved_at: {
      type: Date,
      default: null,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

module.exports = mongoose.model('Alert', alertSchema);
