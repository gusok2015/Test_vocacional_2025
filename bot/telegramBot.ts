import { Telegraf, Markup } from 'telegraf';
import * as dotenv from 'dotenv';
import { QUESTIONS } from '../src/data/questions';
import { CAREERS } from '../src/data/careers';
import { RIASEC_PROFILES } from '../src/data/riasecProfiles';
import { calculateRiasecScores, getTopRiasecDimensions, getRankedCareers } from '../src/utils/riasecCalculator';
import type { AgeGroup, QuestionOption, RiasecScores } from '../src/types';

dotenv.config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';

if (!BOT_TOKEN) {
  console.log('⚠️ TELEGRAM_BOT_TOKEN no configurado en .env. El bot de Telegram iniciará en modo simulación local.');
}

export const bot = new Telegraf(BOT_TOKEN || 'DUMMY_TOKEN');

// Sesión en memoria para almacenar las respuestas por chatId
interface UserSession {
  ageGroup: AgeGroup | null;
  currentQuestionIndex: number;
  answers: Record<number, QuestionOption>;
}

const userSessions: Record<number, UserSession> = {};

function getSession(chatId: number): UserSession {
  if (!userSessions[chatId]) {
    userSessions[chatId] = {
      ageGroup: null,
      currentQuestionIndex: 0,
      answers: {},
    };
  }
  return userSessions[chatId];
}

// Comando /start
bot.start((ctx) => {
  const chatId = ctx.chat.id;
  userSessions[chatId] = { ageGroup: null, currentQuestionIndex: 0, answers: {} };

  const welcomeMessage = `🧭 *¡Hola! Bienvenido a VocacioNext Bot*

Soy tu asistente vocacional inteligente de *Modelo RIASEC 2025*.
Te guiaré paso a paso para descubrir tu perfil vocacional y las mejores carreras del siglo XXI.

Para comenzar, por favor selecciona tu *etapa de vida*:`;

  return ctx.replyWithMarkdown(
    welcomeMessage,
    Markup.inlineKeyboard([
      [Markup.button.callback('🎓 Secundaria / Primer Empleo (15-18)', 'age_teen')],
      [Markup.button.callback('🚀 Joven Adulto (19-25)', 'age_young_adult')],
      [Markup.button.callback('🔄 Reinvención de Carrera (26-45)', 'age_career_changer')],
      [Markup.button.callback('💡 Senior & Mentores (46+)', 'age_senior_learner')],
    ])
  );
});

// Manejador de selección de etapa de vida
const ageGroupMap: Record<string, AgeGroup> = {
  age_teen: 'teen',
  age_young_adult: 'young_adult',
  age_career_changer: 'career_changer',
  age_senior_learner: 'senior_learner',
};

Object.keys(ageGroupMap).forEach((actionKey) => {
  bot.action(actionKey, async (ctx) => {
    const chatId = ctx.chat?.id;
    if (!chatId) return;

    const session = getSession(chatId);
    session.ageGroup = ageGroupMap[actionKey];
    session.currentQuestionIndex = 0;
    session.answers = {};

    await ctx.answerCbQuery();
    await ctx.reply(`✅ *Etapa seleccionada*. ¡Comenzamos con el test de 10 preguntas!`);
    sendQuestion(ctx, chatId, 0);
  });
});

// Función para enviar una pregunta al usuario
async function sendQuestion(ctx: any, chatId: number, questionIndex: number) {
  const question = QUESTIONS[questionIndex];
  if (!question) return sendResults(ctx, chatId);

  let msgText = `*Pregunta ${question.id} de ${QUESTIONS.length}* • _${question.category}_\n\n`;
  msgText += `*${question.title}*\n\n`;

  const buttons = question.options.map((opt, i) => {
    const letter = String.fromCharCode(65 + i);
    msgText += `*${letter})* ${opt.text}\n\n`;
    return Markup.button.callback(`Opción ${letter}`, `ans_${question.id}_${opt.id}`);
  });

  // Organizar botones en 2 columnas
  const inlineMatrix = [];
  for (let i = 0; i < buttons.length; i += 2) {
    inlineMatrix.push(buttons.slice(i, i + 2));
  }

  await ctx.replyWithMarkdown(msgText, Markup.inlineKeyboard(inlineMatrix));
}

// Manejador de respuestas a preguntas (ans_QID_OPTID)
bot.action(/^ans_(\d+)_(.+)$/, async (ctx) => {
  const chatId = ctx.chat?.id;
  if (!chatId) return;

  const match = ctx.match;
  const questionId = parseInt(match[1]);
  const optionId = match[2];

  const session = getSession(chatId);
  const question = QUESTIONS.find((q) => q.id === questionId);
  const selectedOption = question?.options.find((o) => o.id === optionId);

  if (selectedOption) {
    session.answers[questionId] = selectedOption;
  }

  await ctx.answerCbQuery();
  session.currentQuestionIndex += 1;

  if (session.currentQuestionIndex < QUESTIONS.length) {
    sendQuestion(ctx, chatId, session.currentQuestionIndex);
  } else {
    sendResults(ctx, chatId);
  }
});

// Enviar resultados al usuario
async function sendResults(ctx: any, chatId: number) {
  const session = getSession(chatId);
  const scores = calculateRiasecScores(session.answers);
  const topDimensions = getTopRiasecDimensions(scores);
  const dominantCode = topDimensions[0].code;
  const dominantProfile = RIASEC_PROFILES[dominantCode];

  const rankedCareers = getRankedCareers(scores, CAREERS);
  const top4 = rankedCareers.slice(0, 4);

  let resultMsg = `🎉 *¡Felicidades! Completaste tu Test Vocacional VocacioNext*\n\n`;
  resultMsg += `📊 *Tu Perfil Principal:* ${dominantProfile.name}\n`;
  resultMsg += `✨ _"${dominantProfile.tagline}"_\n\n`;
  resultMsg += `${dominantProfile.description}\n\n`;

  resultMsg += `🏆 *Top 4 Carreras Recomendadas:*\n`;
  top4.forEach((item, idx) => {
    resultMsg += `\n*${idx + 1}. ${item.career.title}* (${item.matchScore}% Compatibilidad)\n`;
    resultMsg += `   • 💰 Salario: ${item.career.salaryRange}\n`;
    resultMsg += `   • 💻 Modalidad: ${item.career.modality}\n`;
    resultMsg += `   • 📈 Demanda: ${item.career.demandLevel}\n`;
  });

  resultMsg += `\n\nPara ver la hoja de ruta de una carrera, envía /roadmap`;

  await ctx.replyWithMarkdown(
    resultMsg,
    Markup.inlineKeyboard([
      [Markup.button.callback('🗺️ Ver Roadmaps de Estudio', 'cmd_roadmaps')],
      [Markup.button.callback('🔄 Repetir Test', 'cmd_restart')],
    ])
  );
}

// Botones de acción final
bot.action('cmd_roadmaps', async (ctx) => {
  await ctx.answerCbQuery();
  let text = `🗺️ *Hojas de Ruta de Estudio Disponibles:*\n\n`;
  CAREERS.slice(0, 5).forEach((c, i) => {
    text += `*${i + 1}. ${c.title}*\nDuración: ${c.studyDuration}\n\n`;
  });
  await ctx.replyWithMarkdown(text);
});

bot.action('cmd_restart', async (ctx) => {
  await ctx.answerCbQuery();
  const chatId = ctx.chat?.id;
  if (chatId) {
    userSessions[chatId] = { ageGroup: null, currentQuestionIndex: 0, answers: {} };
  }
  await ctx.reply(`🔄 Test reiniciado. Escribe /start para comenzar.`);
});

// Comandos adicionales
bot.command('carreras', (ctx) => {
  let text = `📚 *Catálogo de Carreras RIASEC 2025:*\n\n`;
  CAREERS.forEach((c) => {
    text += `• *${c.title}* (${c.area}) - Salario: ${c.salaryRange}\n`;
  });
  return ctx.replyWithMarkdown(text);
});

bot.command('ayuda', (ctx) => {
  const text = `ℹ️ *Comandos Disponibles en VocacioNext Bot:*
  
/start - Iniciar el test vocacional conversacional
/carreras - Explorar el catálogo completo de carreras
/roadmap - Ver planes de estudio recomendados
/ayuda - Mostrar esta ayuda`;
  return ctx.replyWithMarkdown(text);
});
