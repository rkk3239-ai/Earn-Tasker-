# Telegram Mini App — Admin Backend

A simple Node.js + Express + MongoDB backend that powers your Admin Panel (Users, Withdrawals, Referrals, Tasks, Settings) and sends Telegram notifications.

## ✨ Features
- Users list, search, block/unblock, balance update
- Withdrawals list, create (by user), approve/reject with balance deduction
- Referrals leaderboard
- Task stats + settings (daily limit, reward per task, min withdraw, referral bonus)
- Settings page values (group/support/dev links, ad networks) stored in DB
- Telegram notifications to Admin and User

## 📦 Install
```bash
npm install
cp .env.example .env
# edit .env with your BOT_TOKEN and MongoDB URI
```

## ▶️ Run
```bash
node server.js
# or
npm run dev
```

Open health check: http://localhost:4000/api/health

## 🧪 Seed demo data
```bash
curl -X POST http://localhost:4000/api/seed
```

## 🔌 API (short)
- `GET /api/users?search=&page=&limit=`
- `PATCH /api/users/:id/status`  `{ "status": "active" | "blocked" }`
- `PATCH /api/users/:id/balance` `{ "balance": 123 }`

- `GET /api/withdrawals?status=all|pending|completed|rejected`
- `POST /api/withdrawals` `{ "tgId": 1001, "amount": 50, "method": "Bkash" }`
- `PATCH /api/withdrawals/:id/status` `{ "status": "pending"|"completed"|"rejected" }`

- `GET /api/referrals/top`

- `GET /api/tasks/stats`
- `PUT /api/tasks/settings` `{ "dailyTaskLimit":200, "rewardPerTask":0.1, "minWithdraw":50, "referralBonus":5 }`

- `GET /api/settings`
- `PUT /api/settings` any of: `{ minWithdraw, dailyTaskLimit, rewardPerTask, referralBonus, monetagEnabled, gigapubEnabled, groupLink, supportLink, devContact }`

## 🔔 Telegram notifications
- Set `BOT_TOKEN` and `ADMIN_TELEGRAM_ID` in `.env`
- Admin gets a message when a new withdrawal is created.
- User gets a message when their withdrawal is completed/rejected.

## 🧩 Admin Panel hookup
Your existing HTML can call these endpoints using `fetch()` to populate tables (Users/Withdrawals/etc.).