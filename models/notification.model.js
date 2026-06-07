const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    user_id: {
      type: String,
      required: true,
      ref: 'User',
      index: true,
    },
    alert_id: {
      type: String,
      ref: 'Alert',
      default: null,
      index: true,
    },
    channel: {
      type: String,
      required: true,
      enum: ['email', 'sms', 'push'],
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
    is_read: {
      type: Boolean,
      default: false,
    },
    sent_at: {
      type: Date,
      default: null,
    },
    read_at: {
      type: Date,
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

module.exports = mongoose.model('Notification', notificationSchema);
