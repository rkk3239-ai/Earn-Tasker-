const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  minWithdraw: { type: Number, default: 50 },
  dailyTaskLimit: { type: Number, default: 200 },
  rewardPerTask: { type: Number, default: 0.1 },
  referralBonus: { type: Number, default: 5 },
  monetagEnabled: { type: Boolean, default: true },
  gigapubEnabled: { type: Boolean, default: true },
  groupLink: { type: String },
  supportLink: { type: String },
  devContact: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);