const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const automationRuleSchema = new mongoose.Schema(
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
    threshold_id: {
      type: String,
      required: true,
      ref: 'OccupancyThreshold',
      index: true,
    },
    device_type: {
      type: String,
      required: true,
      enum: ['light', 'fan', 'ac', 'all'],
    },
    action: {
      type: String,
      required: true,
      enum: ['on', 'off', 'adjust'],
    },
    adjust_value: {
      type: Number,
      default: null,
    },
    delay_seconds: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('AutomationRule', automationRuleSchema);
