const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const occupancyLogSchema = new mongoose.Schema(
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
    student_count: {
      type: Number,
      required: true,
      min: 0,
    },
    detection_source: {
      type: String,
      required: true,
      enum: ['camera', 'sensor', 'manual'],
    },
    confidence_score: {
      type: Number,
      min: 0,
      max: 1,
      default: null,
    },
    snapshot_url: {
      type: String,
      trim: true,
      default: null,
    },
    recorded_at: {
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

module.exports = mongoose.model('OccupancyLog', occupancyLogSchema);
