const axios = require("axios");

const BOT_TOKEN = "8911302432:AAESyG4lWvE-PvStMpo1lxEpe7Hi_5oXzcw";
const CHAT_ID = "1376230035";

async function sendMessage() {
    try {
        const message = `Service running: ${new Date().toISOString()}`;

        await axios.post(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                chat_id: CHAT_ID,
                text: message,
            }
        );

        console.log("Message sent");
    } catch (err) {
        console.error("Telegram error:", err.message);
    }
}

console.log("Service started");

sendMessage();

setInterval(() => {
    sendMessage();
}, 60 * 1000);