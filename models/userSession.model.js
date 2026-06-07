const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const userSessionSchema = new mongoose.Schema(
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
    token_hash: {
      type: String,
      required: true,
      index: true,
    },
    ip_address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 45,
    },
    user_agent: {
      type: String,
      trim: true,
      default: null,
    },
    expires_at: {
      type: Date,
      required: true,
      index: true,
    },
    revoked: {
      type: Boolean,
      default: false,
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

module.exports = mongoose.model('UserSession', userSessionSchema);
