const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema(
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
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    type: {
      type: String,
      required: true,
      enum: ['light', 'fan', 'ac', 'sensor'],
    },
    brand: {
      type: String,
      trim: true,
      maxlength: 80,
      default: null,
    },
    model: {
      type: String,
      trim: true,
      maxlength: 80,
      default: null,
    },
    serial_number: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
    power_watts: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      required: true,
      enum: ['on', 'off', 'error'],
      default: 'off',
    },
    installed_at: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Device', deviceSchema);
