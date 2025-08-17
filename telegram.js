const TelegramBot = require('node-telegram-bot-api');
const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN_ID = process.env.ADMIN_TELEGRAM_ID;

let bot = null;
if (BOT_TOKEN) {
  bot = new TelegramBot(BOT_TOKEN, { polling: false });
  console.log('🤖 Telegram bot ready for notifications');
}

async function notifyAdmin(text){
  try{
    if(!bot || !ADMIN_ID) return;
    await bot.sendMessage(ADMIN_ID, text, { parse_mode: 'HTML' });
  }catch(e){ console.error('notifyAdmin error:', e.message); }
}

async function notifyUser(chatId, text){
  try{
    if(!bot || !chatId) return;
    await bot.sendMessage(chatId, text, { parse_mode: 'HTML' });
  }catch(e){ console.error('notifyUser error:', e.message); }
}

module.exports = { notifyAdmin, notifyUser };