import axios from "axios";

const BOT_TOKEN = "8071280478:AAFnE0kjHd98oFYx1Nmj27eUxVKA0flp9f8";
const botURL = `https://api.telegram.org/bot${BOT_TOKEN}`;

const userStates = {};
let offset = 0;

async function startBot() {
  while (true) {
    const res = await axios.get(`${botURL}/getUpdates`, {
      params: { offset, timeout: 30 },
    });

    const updates = res.data.result;

    for (const update of updates) {
      offset = update.update_id + 1;

      if (!update.message) continue;

      const chatId = update.message.chat.id;
      const text = update.message.text?.trim();

      // Agar foydalanuvchi /start yuborsa
      if (text === "/start") {
        userStates[chatId] = { step: 0, data: {} };
        await sendMessage(chatId, " Salom! Ismingizni kiriting:");
        continue;
      }

      // Agar user /start qilmagan bo‘lsa
      if (!userStates[chatId]) {
        await sendMessage(chatId, " Iltimos, /start yozib boshlang.");
        continue;
      }

      const state = userStates[chatId];

      if (state.step === 0) {
        state.data.firstName = text;
        state.step = 1;
        await sendMessage(chatId, "Familiyangizni kiriting:");
      } else if (state.step === 1) {
        state.data.lastName = text;
        state.step = 2;
        await sendMessage(chatId, "Otasining ismini kiriting:");
      } else if (state.step === 2) {
        state.data.fatherName = text;
        state.step = 3;
        await sendMessage(
          chatId,
          `Rahmat!\nIsm: ${state.data.firstName}\nFamiliya: ${state.data.lastName}\nOtasining ismi: ${state.data.fatherName}`
        );
        delete userStates[chatId];
        process.exit(0);
      }
    }
  }
}

async function sendMessage(chatId, text) {
  await axios.post(`${botURL}/sendMessage`, {
    chat_id: chatId,
    text,
  });
}

startBot();
