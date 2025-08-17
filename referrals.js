const router = require('express').Router();
const User = require('../models/User');

// GET /api/referrals/top
router.get('/top', async (req,res)=>{
  const items = await User.find({}).sort({ referrals: -1 }).limit(50);
  res.json({ ok:true, items });
});

module.exports = router;