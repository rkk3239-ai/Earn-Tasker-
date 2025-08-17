const router = require('express').Router();
const User = require('../models/User');

// GET /api/users?search=&page=1&limit=20
router.get('/', async (req,res)=>{
  const { search = '', page = 1, limit = 20 } = req.query;
  const q = search ? { username: { $regex: search, $options: 'i' } } : {};
  const skip = (Number(page)-1) * Number(limit);
  const [items, total] = await Promise.all([
    User.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(q)
  ]);
  res.json({ ok:true, items, total });
});

// PATCH /api/users/:id/status { status: 'active'|'blocked' }
router.patch('/:id/status', async (req,res)=>{
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['active','blocked'];
  if(!allowed.includes(status)) return res.status(400).json({ ok:false, error:'Invalid status' });
  const user = await User.findByIdAndUpdate(id, { status }, { new:true });
  res.json({ ok:true, user });
});

// PATCH /api/users/:id/balance { balance }
router.patch('/:id/balance', async (req,res)=>{
  const { id } = req.params;
  const { balance } = req.body;
  const user = await User.findByIdAndUpdate(id, { balance }, { new:true });
  res.json({ ok:true, user });
});

module.exports = router;