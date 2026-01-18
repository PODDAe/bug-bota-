const fs = require('fs')

const config = {
    owner: "638", // Ganti Number Kalian agar bisa mengakses bot
    botNumber: "628", // Ganti Number Kalian agar bisa mengakses bot
    setPair: "AMBATUKM",
    thumbUrl: "https://files.catbox.moe/eult4x.jpg",
    session: "sessions",
    status: {
        public: true, // Ubah Ke false Jika Ingin mode self
        terminal: true, // Jangan di Ubah ke false, kalo gk mau pake qr code
        reactsw: false, // Bebas Ubah, true Auto sw otomatis
    },
    message: {
        owner: "｢ ACCESS DENIED ｣",
        group: "Ketiknya Didalam Group Yang Mau Di Bug Bego.",
        admin: "｢ ACCESS DENIED ｣",
        private: "this is specifically for private chat"
    },
    settings: {
        title: "𝐅𝐲𝐳𝐳𝐌𝐨𝐝𝐬𝐬",
        packname: '🕸 --𝐅𝐲𝐳𝐳 - 𝐂𝐨𝐫𝐞𝐕𝟏𝟎',
        description: "This Script By FyzzModss",
        author: 'https://telegram.com/FyzzModss',
        footer: "ジャス - FyzzOffcial`"
    },
    newsletter: {
        name: "Information FyzzModss",
        id: "120363424020283759@newsletter"
    },
    socialMedia: {
        YouTube: "https://youtube.com/@ColllBangetttWkwkkwk",
        GitHub: "https://github.com/kiuur",
        Telegram: "https://t.me/FyzzModss",
        ChannelWA: "https://whatsapp.com/channel/0029VbBFQNb17En3MAIHaU3R"
    }
}

module.exports = config;

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
