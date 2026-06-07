const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      trim: true,
      default: null,
    },
    permissions: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },
    is_system_role: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Role', roleSchema);
