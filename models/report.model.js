const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    school_id: {
      type: String,
      required: true,
      ref: 'School',
      index: true,
    },
    generated_by: {
      type: String,
      required: true,
      ref: 'User',
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['daily', 'weekly', 'monthly', 'custom'],
    },
    period_start: {
      type: Date,
      required: true,
    },
    period_end: {
      type: Date,
      required: true,
    },
    total_kwh: {
      type: Number,
      required: true,
      min: 0,
    },
    total_cost_saved: {
      type: Number,
      required: true,
      min: 0,
    },
    file_url: {
      type: String,
      trim: true,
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

module.exports = mongoose.model('Report', reportSchema);
