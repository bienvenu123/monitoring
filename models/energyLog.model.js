const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const energyLogSchema = new mongoose.Schema(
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
    kwh_consumed: {
      type: Number,
      required: true,
      min: 0,
    },
    duration_minutes: {
      type: Number,
      required: true,
      min: 0,
    },
    cost_amount: {
      type: Number,
      min: 0,
      default: null,
    },
    tariff_id: {
      type: String,
      ref: 'EnergyTariff',
      default: null,
      index: true,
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

module.exports = mongoose.model('EnergyLog', energyLogSchema);
