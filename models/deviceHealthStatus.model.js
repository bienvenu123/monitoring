const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const deviceHealthStatusSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    device_id: {
      type: String,
      required: true,
      ref: 'Device',
      index: true,
    },
    last_ping: {
      type: Date,
      required: true,
    },
    signal_strength: {
      type: Number,
      default: null,
    },
    error_code: {
      type: String,
      trim: true,
      maxlength: 50,
      default: null,
    },
    error_message: {
      type: String,
      trim: true,
      default: null,
    },
    is_online: {
      type: Boolean,
      required: true,
      default: false,
    },
    battery_level: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    firmware_version: {
      type: String,
      trim: true,
      maxlength: 50,
      default: null,
    },
    recorded_at: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

module.exports = mongoose.model('DeviceHealthStatus', deviceHealthStatusSchema);
