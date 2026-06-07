const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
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
    role_id: {
      type: String,
      required: true,
      ref: 'Role',
      index: true,
    },
    first_name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    last_name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 150,
      unique: true,
      index: true,
    },
    password_hash: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: null,
    },
    avatar_url: {
      type: String,
      trim: true,
      default: null,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    last_login_at: {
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

module.exports = mongoose.model('User', userSchema);
