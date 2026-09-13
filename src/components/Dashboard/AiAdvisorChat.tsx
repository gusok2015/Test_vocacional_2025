import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';
import type { ChatMessage, RiasecScores, Career } from '../../types';

interface AiAdvisorChatProps {
  topDimensionName: string;
  topCareer: Career;
  scores: RiasecScores;
}

export const AiAdvisorChat: React.FC<AiAdvisorChatProps> = ({
  topDimensionName,
  topCareer,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `¡Hola! Soy **OrientaAI**, tu mentor vocacional inteligente. Analicé tus respuestas y detecté que posees un destacado perfil **${topDimensionName}**, con alta afinidad hacia carreras como **${topCareer.title}**.\n\n¿Tienes alguna duda sobre tus resultados, el mercado laboral, cómo elegir universidad o cómo cambiar de carrera? ¡Pregúntame libremente!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const presetQuestions = [
    `¿Cómo empezar en ${topCareer.title} sin experiencia previa?`,
    '¿Qué carreras de mi perfil tienen mejor salario y trabajo remoto?',
    '¿Vale la pena hacer un Bootcamp o estudiar una carrera universitaria?',
    '¿Cómo aprovechar mis conocimientos previos si quiero cambiar de carrera?',
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const generateAiReply = (userQuestion: string): string => {
    const q = userQuestion.toLowerCase();

    if (q.includes('empezar') || q.includes('sin experiencia') || q.includes('inicio')) {
      return `Para comenzar en **${topCareer.title}** sin experiencia previa, la clave es construir pruebas tangibles de habilidad:\n\n1. **Aprende los fundamentos**: Comienza con los cursos introductorios sugeridos (${topCareer.keySkills.slice(0, 2).join(', ')}).\n2. **Construye proyectos reales**: No esperes a tener un título para crear tu primer proyecto. Súbelo a GitHub o Behance.\n3. **Crea redes**: Conecta con profesionales en LinkedIn del área de ${topCareer.area}.`;
    }

    if (q.includes('salario') || q.includes('remoto') || q.includes('sueldo')) {
      return `Las carreras de tu perfil dominantes tienen excelentes perspectivas económicas:\n\n• **${topCareer.title}**: Rango estimado de **${topCareer.salaryRange}** con modalidad **${topCareer.modality}**.\n• La demanda en el mercado internacional para perfiles con tus habilidades es de nivel **${topCareer.demandLevel}**. ¡Es un excelente momento para preparar un CV global!`;
    }

    if (q.includes('bootcamp') || q.includes('universidad') || q.includes('carrera')) {
      return `La decisión depende de tu objetivo y tiempo disponible:\n\n• **Bootcamps/Certificaciones** (3-9 meses): Ideales si buscas inserción rápida o reconversión profesional. Enfocados 100% en práctica.\n• **Grado Universitario / Tecnicatura** (2-5 años): Te darán bases conceptuales profundas, ideales para investigación, licitaciones de gran escala y liderazgo de arquitectura a largo plazo.`;
    }

    if (q.includes('cambiar') || q.includes('edad') || q.includes('aprovechar')) {
      return `¡Nunca es tarde para redirigir tu rumbo profesional! De hecho, las empresas valoran enormemente las **habilidades transversales (Soft Skills)** que desarrollaste en etapas previas: pensamiento crítico, gestión del tiempo y resiliencia. Combinar tu bagaje anterior con competencias digitales en **${topCareer.area}** te convierte en un candidato único.`;
    }

    return `Tu perfil muestra una excelente inclinación analítica y de desarrollo. Te recomiendo profundizar en el mapa de ruta de **${topCareer.title}**, dominando competencias como **${topCareer.keySkills[0]}** y **${topCareer.keySkills[1]}**. ¿Te gustaría explorar algún curso en particular o saber más sobre modalidades laborales?`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateAiReply(query);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl flex flex-col h-[550px] justify-between">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[2px]">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              OrientaAI
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h3>
            <p className="text-xs text-slate-400">Asistente Vocacional Inteligente</p>
          </div>
        </div>

        <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-semibold">
          IA Contextual
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 text-sm ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4 text-cyan-400" />
              </div>
            )}

            <div
              className={`max-w-[85%] p-4 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-bl-none'
              }`}
            >
              {msg.text}
              <span className="block text-[10px] opacity-60 text-right mt-1.5 font-sans">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic">
            <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>OrientaAI está analizando tu consulta...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Preset Questions Chips */}
      <div className="py-2 flex flex-wrap gap-1.5 border-t border-slate-800/80">
        {presetQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors text-left truncate max-w-[280px]"
          >
            💡 {q}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="pt-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Escribe tu pregunta sobre carreras o estudios..."
          className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-500"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!input.trim()}
          className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-all flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
