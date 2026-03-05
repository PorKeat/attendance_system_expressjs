const bot  = require('../configs/bot');

exports.sendMessageToTelegram = async (req, res) => {
  try {
    const chatId = process.env.CHAT_ID;
    const { message } = req.body;

    if (!message) return res.status(400).json({ error: 'Message is required' });


    await bot.sendMessage(chatId, message);

    res.json({ success: true, message: `Message sent: ${message}` });
  } catch (err) {
    console.error('Bot send error:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
};