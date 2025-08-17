require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/public', express.static('public'));

// ===== MongoDB =====
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/miniapp';
mongoose.connect(MONGODB_URI).then(()=>{
  console.log('✅ MongoDB connected');
}).catch(err=>{
  console.error('Mongo error:', err.message);
  process.exit(1);
});

// ===== Models & Utils =====
const User = require('./models/User');
const Withdrawal = require('./models/Withdrawal');
const Task = require('./models/Task');
const Setting = require('./models/Setting');
const { notifyAdmin, notifyUser } = require('./utils/telegram');

// ===== Routes =====
app.use('/api/users', require('./routes/users'));
app.use('/api/withdrawals', require('./routes/withdrawals'));
app.use('/api/referrals', require('./routes/referrals'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/settings', require('./routes/settings'));

// Health
app.get('/api/health', (req,res)=> res.json({ ok:true }));

// Seed route (optional, for demo/testing)
app.post('/api/seed', async (req,res)=>{
  try{
    await Promise.all([User.deleteMany({}), Withdrawal.deleteMany({}), Task.deleteMany({}), Setting.deleteMany({})]);

    const users = await User.insertMany([
      { tgId: 1001, username: 'john_doe', balance: 45, earned: 120.5, tasksDone: 245, status: 'active', referrals: 45 },
      { tgId: 1002, username: 'jane_smith', balance: 30, earned: 95.25, tasksDone: 180, status: 'active', referrals: 32 },
      { tgId: 1003, username: 'mike_j', balance: 0, earned: 50.75, tasksDone: 100, status: 'blocked', referrals: 28 },
      { tgId: 1004, username: 'sarah_w', balance: 15.5, earned: 75.3, tasksDone: 150, status: 'active', referrals: 25 }
    ]);

    const withdrawals = await Withdrawal.insertMany([
      { code: 'WD-1001', user: users[0]._id, amount: 50, method: 'Bkash', status: 'pending' },
      { code: 'WD-1002', user: users[1]._id, amount: 30, method: 'Nagad', status: 'completed' },
      { code: 'WD-1003', user: users[2]._id, amount: 100, method: 'Rocket', status: 'rejected' },
      { code: 'WD-1004', user: users[3]._id, amount: 25, method: 'Bkash', status: 'completed' }
    ]);

    await Setting.create({
      minWithdraw: Number(process.env.MIN_WITHDRAW || 50),
      dailyTaskLimit: Number(process.env.DAILY_TASK_LIMIT || 200),
      rewardPerTask: Number(process.env.REWARD_PER_TASK || 0.1),
      referralBonus: Number(process.env.REFERRAL_BONUS || 5),
      monetagEnabled: true,
      gigapubEnabled: true,
      groupLink: "https://t.me/yourgroup",
      supportLink: "https://t.me/yoursupport",
      devContact: "https://t.me/yourcontact"
    });

    res.json({ ok: true, usersCount: users.length, withdrawalsCount: withdrawals.length });
  }catch(err){
    console.error(err);
    res.status(500).json({ ok:false, error: err.message });
  }
});

// ===== Error Handler =====
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ ok:false, error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`🚀 Server listening on http://localhost:${PORT}`));