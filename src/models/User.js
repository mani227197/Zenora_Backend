const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    settings: {
      reminderEnabled: { type: Boolean, default: true },
      morningReminderTime: { type: String, default: '08:00' },
      eveningReminderTime: { type: String, default: '20:00' },
      currency: { type: String, default: 'INR' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);