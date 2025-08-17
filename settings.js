const router = require('express').Router();
const Setting = require('../models/Setting');

router.get('/', async (req,res)=>{
  const s = await Setting.findOne({});
  res.json({ ok:true, settings: s });
});

router.put('/', async (req,res)=>{
  const s = await Setting.findOneAndUpdate({}, { $set: req.body }, { upsert: true, new: true });
  res.json({ ok:true, settings: s });
});

module.exports = router;