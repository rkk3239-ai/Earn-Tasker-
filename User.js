const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  tgId: { type: Number, required: true, unique: true },
  username: { type: String },
  balance: { type: Number, default: 0 },
  earned: { type: Number, default: 0 },
  tasksDone: { type: Number, default: 0 },
  referrals: { type: Number, default: 0 },
  status: { type: String, enum: ['active','blocked'], default: 'active' },
  wallet: { type: String } // optional payment detail
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);