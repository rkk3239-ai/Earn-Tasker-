const mongoose = require('mongoose');
const { Schema } = mongoose;

const withdrawalSchema = new Schema({
  code: { type: String, unique: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['Bkash','Nagad','Rocket','Other'], default: 'Bkash' },
  status: { type: String, enum: ['pending','completed','rejected'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Withdrawal', withdrawalSchema);