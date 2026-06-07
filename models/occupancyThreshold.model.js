const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const occupancyThresholdSchema = new mongoose.Schema(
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
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    min_count: {
      type: Number,
      required: true,
      min: 0,
    },
    max_count: {
      type: Number,
      required: true,
      min: 0,
    },
    priority: {
      type: Number,
      required: true,
      min: 0,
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

module.exports = mongoose.model('OccupancyThreshold', occupancyThresholdSchema);
