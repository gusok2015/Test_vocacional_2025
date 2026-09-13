import { bot } from './telegramBot';

const token = process.env.TELEGRAM_BOT_TOKEN;

if (token) {
  console.log('🤖 Iniciando VocacioNext Telegram Bot...');
  bot.launch()
    .then(() => console.log('✅ Bot de Telegram activo y escuchando mensajes!'))
    .catch((err) => console.error('Error iniciando Bot de Telegram:', err));
} else {
  console.log('ℹ️ Para activar el Bot en Telegram real:');
  console.log('1. Crea tu bot en Telegram con @BotFather');
  console.log('2. Añade TELEGRAM_BOT_TOKEN=tu_token en un archivo .env');
  console.log('3. Ejecuta "npx ts-node bot/index.ts"');
}

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
