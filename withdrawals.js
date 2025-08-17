const router = require('express').Router();
const Withdrawal = require('../models/Withdrawal');
const User = require('../models/User');
const { notifyAdmin, notifyUser } = require('../utils/telegram');

// Helper to generate code
function code() {
  return 'WD-' + Math.floor(1000 + Math.random()*9000);
}

// GET /api/withdrawals?status=pending|completed|rejected|all
router.get('/', async (req,res)=>{
  const { status = 'all', page = 1, limit = 20 } = req.query;
  const q = status==='all' ? {} : { status };
  const skip = (Number(page)-1) * Number(limit);
  const items = await Withdrawal.find(q).populate('user').sort({ createdAt:-1 }).skip(skip).limit(Number(limit));
  const total = await Withdrawal.countDocuments(q);
  res.json({ ok:true, items, total });
});

// POST /api/withdrawals  { tgId, amount, method }
router.post('/', async (req,res)=>{
  const { tgId, amount, method='Bkash' } = req.body;
  const user = await User.findOne({ tgId });
  if(!user) return res.status(404).json({ ok:false, error:'User not found' });
  if(user.balance < amount) return res.status(400).json({ ok:false, error:'Insufficient balance' });

  const w = await Withdrawal.create({ code: code(), user: user._id, amount, method, status:'pending' });
  await notifyAdmin(`💸 <b>New Withdrawal</b>\nUser: @${user.username || user.tgId}\nAmount: ৳${amount}\nMethod: ${method}\nCode: ${w.code}`);
  res.json({ ok:true, item: await w.populate('user') });
});

// PATCH /api/withdrawals/:id/status { status }
router.patch('/:id/status', async (req,res)=>{
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['pending','completed','rejected'];
  if(!allowed.includes(status)) return res.status(400).json({ ok:false, error:'Invalid status' });
  const w = await Withdrawal.findById(id).populate('user');
  if(!w) return res.status(404).json({ ok:false, error:'Not found' });

  // If completed and user has enough balance, deduct
  if(status === 'completed' && w.status !== 'completed'){
    const user = await User.findById(w.user._id);
    if(user.balance < w.amount){
      return res.status(400).json({ ok:false, error:'User balance too low to complete' });
    }
    user.balance -= w.amount;
    await user.save();
    await notifyUser(user.tgId, `✅ <b>Withdrawal Completed</b>\nAmount: ৳${w.amount}\nCode: ${w.code}`);
  }
  if(status === 'rejected' && w.status !== 'rejected'){
    await notifyUser(w.user.tgId, `❌ <b>Withdrawal Rejected</b>\nAmount: ৳${w.amount}\nCode: ${w.code}`);
  }

  w.status = status;
  await w.save();
  res.json({ ok:true, item: w });
});

module.exports = router;