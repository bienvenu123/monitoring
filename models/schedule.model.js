const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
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
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    day_of_week: {
      type: Number,
      required: true,
      min: 0,
      max: 6,
    },
    start_time: {
      type: String,
      required: true,
      trim: true,
    },
    end_time: {
      type: String,
      required: true,
      trim: true,
    },
    recurrence: {
      type: String,
      required: true,
      enum: ['daily', 'weekly', 'monthly'],
    },
    pre_condition_mins: {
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

module.exports = mongoose.model('Schedule', scheduleSchema);
