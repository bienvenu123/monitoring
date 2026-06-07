const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true,
      index: true,
    },
    building_id: {
      type: String,
      required: true,
      ref: 'Building',
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    floor: {
      type: Number,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 0,
    },
    room_type: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    area_sqm: {
      type: Number,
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

module.exports = mongoose.model('Classroom', classroomSchema);
