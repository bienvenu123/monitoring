const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const deviceMaintenanceLogSchema = new mongoose.Schema(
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
    performed_by: {
      type: String,
      required: true,
      ref: 'User',
      index: true,
    },
    maintenance_type: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    cost: {
      type: Number,
      min: 0,
      default: null,
    },
    next_service_date: {
      type: Date,
      default: null,
    },
    performed_at: {
      type: Date,
      required: true,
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

module.exports = mongoose.model('DeviceMaintenanceLog', deviceMaintenanceLogSchema);
