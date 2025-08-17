const mongoose = require('mongoose');
const { Schema } = mongoose;

const taskSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, default: 'ad_view' },
  reward: { type: Number, default: 0.1 },
  status: { type: String, enum: ['pending','completed'], default: 'completed' }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);