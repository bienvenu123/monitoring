const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const deviceControlLogSchema = new mongoose.Schema(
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
    rule_id: {
      type: String,
      ref: 'AutomationRule',
      default: null,
      index: true,
    },
    action: {
      type: String,
      required: true,
      enum: ['on', 'off', 'adjust'],
    },
    triggered_by: {
      type: String,
      required: true,
      enum: ['rule', 'manual', 'schedule'],
    },
    triggered_by_user: {
      type: String,
      ref: 'User',
      default: null,
      index: true,
    },
    previous_status: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    new_status: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    executed_at: {
      type: Date,
      required: true,
      default: Date.now,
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

module.exports = mongoose.model('DeviceControlLog', deviceControlLogSchema);
