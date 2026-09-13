import React, { useState, useRef, useEffect } from 'react';
import type { BotMessageItem } from './ChatBubble';
import { ChatBubble } from './ChatBubble';
import { QUESTIONS } from '../../data/questions';
import { CAREERS } from '../../data/careers';
import { RIASEC_PROFILES } from '../../data/riasecProfiles';
import { calculateRiasecScores, getTopRiasecDimensions, getRankedCareers } from '../../utils/riasecCalculator';
import { CareerRoadmapModal } from '../Dashboard/CareerRoadmapModal';
import type { AgeGroup, QuestionOption, Career } from '../../types';
import { Gamepad2, Send, RefreshCcw, Sparkles, Terminal } from 'lucide-react';

export const ChatBotContainer: React.FC = () => {
  const [messages, setMessages] = useState<BotMessageItem[]>([]);
  const [userName, setUserName] = useState<string>('');
  const [step, setStep] = useState<'ask_name' | 'ask_age' | 'questions' | 'results' | 'free_chat'>('ask_name');
  const [, setAgeGroup] = useState<AgeGroup | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, QuestionOption>>({});
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [selectedRoadmapCareer, setSelectedRoadmapCareer] = useState<Career | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Mensaje inicial del Bot pidiendo el nombre en estilo Retro
  useEffect(() => {
    const welcomeNamePrompt: BotMessageItem = {
      id: 'ask_name_msg',
      sender: 'bot',
      text: '👾 **[ SYSTEM READY ] VocacioNext Bot**\n\nSoy tu mentor vocacional con inteligencia artificial basado en el **Modelo Científico RIASEC**. Para iniciar la terminal de diagnóstico, **¿cuál es tu nombre?**',
      timestamp: getTime(),
    };

    setMessages([welcomeNamePrompt]);
  }, []);

  // Manejar recepción de nombre
  const handleReceiveName = (name: string) => {
    const cleanName = name.trim();
    if (!cleanName) return;

    setUserName(cleanName);
    setStep('ask_age');

    const userMsg: BotMessageItem = {
      id: Date.now().toString(),
      sender: 'user',
      text: cleanName,
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const agePromptMsg: BotMessageItem = {
        id: 'ask_age_msg',
        sender: 'bot',
        type: 'age_selection',
        text: `¡Mucho gusto, **${cleanName}**! 🕹️\n\nPara personalizar el algoritmo del test y mis recomendaciones de carrera, selecciona tu **etapa de vida actual**:`,
        timestamp: getTime(),
      };
      setMessages((prev) => [...prev, agePromptMsg]);
    }, 600);
  };

  // Manejar selección de etapa de vida
  const handleSelectAge = (selectedAge: AgeGroup) => {
    setAgeGroup(selectedAge);
    setStep('questions');

    const ageLabel =
      selectedAge === 'teen'
        ? '15-18 Años (Secundaria / Primer Empleo)'
        : selectedAge === 'young_adult'
        ? '19-25 Años (Joven Adulto & Bootcamps)'
        : selectedAge === 'career_changer'
        ? '26-45 Años (Reinvención de Carrera)'
        : '46+ Años (Senior & Mentores)';

    const userMsg: BotMessageItem = {
      id: Date.now().toString(),
      sender: 'user',
      text: `Seleccioné: ${ageLabel}`,
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      sendQuestionBot(0);
    }, 600);
  };

  // Enviar pregunta actual
  const sendQuestionBot = (index: number) => {
    const q = QUESTIONS[index];
    if (!q) return;

    const botQMsg: BotMessageItem = {
      id: `q_${q.id}`,
      sender: 'bot',
      type: 'question',
      questionId: q.id,
      options: q.options,
      text: `**Pregunta ${q.id} de ${QUESTIONS.length}** • _${q.category}_\n\n**${q.title}**\n\n${q.subtitle || ''}`,
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, botQMsg]);
  };

  // Manejar opción seleccionada en pregunta
  const handleSelectOption = (questionId: number, option: QuestionOption) => {
    const userMsg: BotMessageItem = {
      id: Date.now().toString(),
      sender: 'user',
      text: option.text,
      timestamp: getTime(),
    };

    const updatedAnswers = { ...answers, [questionId]: option };
    setAnswers(updatedAnswers);

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const nextIndex = currentQIndex + 1;
    setCurrentQIndex(nextIndex);

    setTimeout(() => {
      setIsTyping(false);

      if (nextIndex < QUESTIONS.length) {
        sendQuestionBot(nextIndex);
      } else {
        finishTestBot(updatedAnswers);
      }
    }, 600);
  };

  // Finalizar test y mostrar resultados dentro del chat
  const finishTestBot = (finalAnswers: Record<number, QuestionOption>) => {
    setStep('results');
    const scores = calculateRiasecScores(finalAnswers);

    const topDims = getTopRiasecDimensions(scores);
    const dominantCode = topDims[0].code;
    const dominantProfile = RIASEC_PROFILES[dominantCode];
    const rankedCareers = getRankedCareers(scores, CAREERS);

    const resultsMsg: BotMessageItem = {
      id: 'results_summary',
      sender: 'bot',
      type: 'results',
      scores,
      dominantCode,
      careers: rankedCareers.slice(0, 4),
      text: `🎉 **[ STAGE CLEARED ] ¡Felicidades, ${userName || 'Gustavo'}! Diagnosticado con éxito.**\n\nTu perfil principal es **${dominantProfile.name}**\n✨ _"${dominantProfile.tagline}"_\n\n${dominantProfile.description}\n\nA continuación puedes revisar tu gráfico dimensional y tus carreras ideales:`,
      timestamp: getTime(),
    };

    const nextPromptMsg: BotMessageItem = {
      id: 'results_prompt',
      sender: 'bot',
      text: `🕹️ **[ TERMINAL CONSULTOR IA ]**: ${userName ? userName + ', puedes' : 'Puedes'} hacerme cualquier pregunta sobre salarios, materias o universidades. ¡Escribe en la terminal abajo!`,
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, resultsMsg, nextPromptMsg]);
    setStep('free_chat');
  };

  // Reiniciar la conversación
  const handleRestartTest = () => {
    setUserName('');
    setStep('ask_name');
    setAgeGroup(null);
    setCurrentQIndex(0);
    setAnswers({});

    const welcomeResetMsg: BotMessageItem = {
      id: `reset_${Date.now()}`,
      sender: 'bot',
      text: '🔄 **[ SYSTEM RESTART ]**\n\n¡Hola! Soy tu mentor vocacional IA. Para personalizar la terminal, **¿cuál es tu nombre?**',
      timestamp: getTime(),
    };

    setMessages([welcomeResetMsg]);
  };

  // Enviar mensaje o respuesta escrita en la barra
  const handleSendInput = (overrideText?: string) => {
    const textToSend = overrideText || input;
    if (!textToSend.trim()) return;

    if (step === 'ask_name' && !userName) {
      handleReceiveName(textToSend);
      return;
    }

    const userMsg: BotMessageItem = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let replyText = `Entiendo tu consulta, ${userName || 'Gustavo'}. Puedes revisar el catálogo de carreras o solicitar los roadmaps de estudio paso a paso.`;

      const qLower = textToSend.toLowerCase();
      if (qLower.includes('reiniciar') || qLower.includes('/start')) {
        handleRestartTest();
        return;
      }

      if (qLower.includes('salario') || qLower.includes('sueldo') || qLower.includes('remoto')) {
        replyText = `💰 **DATA SALARIAL:** ${userName || 'Gustavo'}, las carreras tecnológicas ofrecen sueldos entre **$2,500 y $7,500 USD/mes** con modalidad 100% remota.`;
      } else if (qLower.includes('carrera') || qLower.includes('opciones')) {
        replyText = `📚 **CATÁLOGO DE CARRERAS:**\n• Ingeniería en Desarrollo de Software\n• Ciencia de Datos e IA\n• Diseño UX/UI Digital\n• Ciberseguridad & DevSecOps\n• People Analytics & Talento\n• Growth Marketing Digital`;
      }

      const botReply: BotMessageItem = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: replyText,
        timestamp: getTime(),
      };

      setMessages((prev) => [...prev, botReply]);
    }, 700);
  };

  return (
    <div className="h-full flex flex-col justify-between max-w-4xl mx-auto w-full px-3 py-2 overflow-hidden relative">
      
      {/* Retro CRT Overlay Line Pattern */}
      <div className="absolute inset-0 retro-crt-overlay pointer-events-none z-10" />

      {/* Contenedor del Stream de Mensajes con Scroll Interno Único */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 sm:pr-2 relative z-0">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg}
            onSelectOption={handleSelectOption}
            onSelectAge={handleSelectAge}
            onOpenRoadmap={(c) => setSelectedRoadmapCareer(c)}
            onRestartTest={handleRestartTest}
          />
        ))}

        {isTyping && (
          <div className="flex items-center gap-3 text-xs text-[#00f0ff] italic my-2 animate-pulse pl-2 retro-mono">
            <Gamepad2 className="w-4 h-4 text-[#00f0ff] animate-spin" />
            <span>// PROCESSING_DIALOGUE...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Retro Prompt Chips */}
      <div className="py-2 flex flex-wrap gap-2 shrink-0 relative z-20">
        {step === 'free_chat' && (
          <>
            <button
              onClick={() => handleSendInput('¿Cuáles son los salarios promedios de las carreras?')}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#160d2c] hover:bg-[#00f0ff] hover:text-slate-950 text-[#00f0ff] border border-[#00f0ff]/40 transition-colors flex items-center gap-1.5 retro-mono font-bold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>💰 SALARIOS & REMOTO</span>
            </button>
            <button
              onClick={() => handleSendInput('¿Cómo funciona el bootcamp de aceleración?')}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#160d2c] hover:bg-[#ff007f] hover:text-white text-[#ff007f] border border-[#ff007f]/40 transition-colors flex items-center gap-1.5 retro-mono font-bold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>🚀 BOOTCAMPS VS UNIV</span>
            </button>
          </>
        )}
        <button
          onClick={handleRestartTest}
          className="text-xs px-3 py-1.5 rounded-xl bg-[#160d2c] hover:bg-rose-950 text-rose-400 border border-rose-500/40 transition-colors flex items-center gap-1.5 ml-auto retro-mono font-bold"
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          <span>RE-START</span>
        </button>
      </div>

      {/* Retro Terminal Input Bar */}
      <div className="shrink-0 bg-[#160d2c] border-2 border-[#00f0ff] box-glow-cyan rounded-xl p-2 pl-4 pr-3 flex items-center justify-between gap-3 relative z-20">
        
        <div className="flex items-center gap-2 flex-1">
          <Terminal className="w-5 h-5 text-[#00f0ff] shrink-0" />
          <span className="text-[#00f0ff] retro-mono text-sm font-bold hidden sm:inline">&gt;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendInput()}
            placeholder={
              step === 'ask_name' && !userName
                ? 'Escribe tu nombre para iniciar...'
                : 'Escribe tu diálogo para el Bot...'
            }
            className="w-full bg-transparent text-[#00f0ff] text-sm sm:text-base focus:outline-none placeholder:text-slate-500 retro-mono font-bold"
          />
        </div>

        <button
          onClick={() => handleSendInput()}
          disabled={!input.trim()}
          className="px-5 py-2.5 rounded-lg bg-[#00f0ff] hover:bg-[#ff007f] disabled:opacity-40 text-slate-950 hover:text-white font-bold retro-mono transition-all flex items-center justify-center cursor-pointer shadow-lg shrink-0"
        >
          <Send className="w-4 h-4 mr-1" />
          <span>SEND</span>
        </button>

      </div>

      {/* Modal Roadmap */}
      <CareerRoadmapModal
        career={selectedRoadmapCareer}
        onClose={() => setSelectedRoadmapCareer(null)}
      />

    </div>
  );
};
