const router = require('express').Router();
const Task = require('../models/Task');
const Setting = require('../models/Setting');

// GET /api/tasks/stats (today counts are mocked for simplicity)
router.get('/stats', async (req,res)=>{
  const totalTasks = await Task.countDocuments({});
  const todayTasks = await Task.countDocuments({}); // For demo, same number
  const settings = await Setting.findOne({}) || {};
  res.json({ ok:true, totalTasks, todayTasks, payoutToday: (todayTasks * (settings.rewardPerTask || 0.1)) });
});

// PUT /api/tasks/settings { dailyTaskLimit, rewardPerTask, minWithdraw, referralBonus }
router.put('/settings', async (req,res)=>{
  const { dailyTaskLimit, rewardPerTask, minWithdraw, referralBonus } = req.body;
  const settings = await Setting.findOneAndUpdate({}, {
    $set: { dailyTaskLimit, rewardPerTask, minWithdraw, referralBonus }
  }, { upsert: true, new: true });
  res.json({ ok:true, settings });
});

module.exports = router;