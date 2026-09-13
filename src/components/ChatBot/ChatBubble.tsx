import React from 'react';
import { Gamepad2, User, Sparkles } from 'lucide-react';
import type { QuestionOption, Career, RiasecScores } from '../../types';
import { RiasecRadarChart } from '../Dashboard/RiasecRadarChart';

export interface BotMessageItem {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  type?: 'text' | 'age_selection' | 'question' | 'results' | 'roadmap';
  options?: QuestionOption[];
  questionId?: number;
  scores?: RiasecScores;
  dominantCode?: string;
  careers?: { career: Career; matchScore: number }[];
  roadmapCareer?: Career;
  timestamp: string;
}

interface ChatBubbleProps {
  message: BotMessageItem;
  onSelectOption?: (questionId: number, option: QuestionOption) => void;
  onSelectAge?: (age: 'teen' | 'young_adult' | 'career_changer' | 'senior_learner') => void;
  onOpenRoadmap?: (career: Career) => void;
  onRestartTest?: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  onSelectOption,
  onSelectAge,
  onOpenRoadmap,
  onRestartTest,
}) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex gap-3 text-sm my-4 ${isBot ? 'justify-start' : 'justify-end'} animate-in fade-in duration-300`}>
      
      {/* Retro Arcade Bot Avatar */}
      {isBot && (
        <div className="w-10 h-10 rounded-xl bg-[#160d2c] border-2 border-[#00f0ff] box-glow-cyan flex items-center justify-center shrink-0 mt-1">
          <Gamepad2 className="w-5 h-5 text-[#00f0ff]" />
        </div>
      )}

      <div className="max-w-[90%] sm:max-w-[80%] space-y-3">
        
        {/* Message Bubble Box */}
        <div
          className={`p-5 rounded-2xl whitespace-pre-wrap leading-relaxed shadow-xl retro-mono ${
            isBot
              ? 'bg-[#160d2c]/95 border-2 border-[#00f0ff]/50 text-slate-100 rounded-tl-none box-glow-cyan'
              : 'bg-gradient-to-r from-[#ff007f] to-[#8a2be2] text-white rounded-tr-none border border-[#ff007f] box-glow-pink'
          }`}
        >
          {message.text}
          <span className="block text-[10px] opacity-70 text-right mt-2 retro-mono tracking-widest text-[#00f0ff]">
            // TIMESTAMP: {message.timestamp}
          </span>
        </div>

        {/* Retro Age Selection Buttons */}
        {message.type === 'age_selection' && onSelectAge && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              onClick={() => onSelectAge('teen')}
              className="p-3.5 rounded-xl bg-[#160d2c] border-2 border-[#00f0ff]/40 hover:border-[#00f0ff] text-left transition-all text-xs retro-mono font-bold text-slate-200 hover:text-[#00f0ff] box-glow-cyan group"
            >
              🕹️ [ LEVEL 1 ] 15-18 AÑOS (Secundaria / Primer Empleo)
            </button>
            <button
              onClick={() => onSelectAge('young_adult')}
              className="p-3.5 rounded-xl bg-[#160d2c] border-2 border-[#ff007f]/40 hover:border-[#ff007f] text-left transition-all text-xs retro-mono font-bold text-slate-200 hover:text-[#ff007f] box-glow-pink group"
            >
              🚀 [ LEVEL 2 ] 19-25 AÑOS (Joven Adulto & Bootcamps)
            </button>
            <button
              onClick={() => onSelectAge('career_changer')}
              className="p-3.5 rounded-xl bg-[#160d2c] border-2 border-[#ffbe0b]/40 hover:border-[#ffbe0b] text-left transition-all text-xs retro-mono font-bold text-slate-200 hover:text-[#ffbe0b] group"
            >
              🔄 [ RE-START ] 26-45 AÑOS (Reinvención de Carrera)
            </button>
            <button
              onClick={() => onSelectAge('senior_learner')}
              className="p-3.5 rounded-xl bg-[#160d2c] border-2 border-purple-500/40 hover:border-purple-400 text-left transition-all text-xs retro-mono font-bold text-slate-200 hover:text-purple-300 group"
            >
              💡 [ MASTER ] 46+ AÑOS (Senior & Mentores)
            </button>
          </div>
        )}

        {/* Retro Question Options Buttons */}
        {message.type === 'question' && message.options && message.questionId && onSelectOption && (
          <div className="space-y-2.5 pt-1">
            {message.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i);
              return (
                <button
                  key={opt.id}
                  onClick={() => onSelectOption(message.questionId!, opt)}
                  className="w-full p-3.5 rounded-xl bg-[#0c071e]/90 hover:bg-[#160d2c] border-2 border-[#00f0ff]/30 hover:border-[#00f0ff] text-left transition-all text-xs sm:text-sm retro-mono font-bold text-slate-200 hover:text-white flex items-start gap-3 shadow-lg hover:scale-[1.01] active:scale-95 group select-none"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#160d2c] border border-[#00f0ff] text-[#00f0ff] font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-[#00f0ff] group-hover:text-slate-950 transition-colors">
                    [{letter}]
                  </span>
                  <span className="pt-0.5 leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Retro Results Card */}
        {message.type === 'results' && message.scores && message.careers && (
          <div className="p-6 rounded-2xl bg-[#160d2c] border-2 border-[#00f0ff] box-glow-cyan shadow-2xl space-y-6">
            
            {/* Embedded Radar Chart */}
            <div className="bg-[#0c071e] p-4 rounded-xl border border-[#00f0ff]/30">
              <h4 className="retro-font text-xl text-[#00f0ff] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#ff007f]" />
                <span>ESPECTRO_DIMENSIONAL_RIASEC.DAT</span>
              </h4>
              <RiasecRadarChart scores={message.scores} />
            </div>

            {/* Recommended Careers List */}
            <div>
              <h4 className="retro-mono text-xs font-bold text-[#ffbe0b] uppercase tracking-wider mb-3">
                🏆 TOP CARRERAS RECOMENDADAS:
              </h4>
              <div className="space-y-3">
                {message.careers.map((item, idx) => (
                  <div
                    key={item.career.id}
                    className="p-4 rounded-xl bg-[#0c071e] border border-[#ff007f]/40 hover:border-[#ff007f] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white retro-mono">
                          #{idx + 1} {item.career.title}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#ff007f]/20 text-[#ff007f] border border-[#ff007f]/40">
                          {item.matchScore}% MATCH
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 retro-mono">
                        💰 {item.career.salaryRange} • 💻 {item.career.modality}
                      </p>
                    </div>

                    {onOpenRoadmap && (
                      <button
                        onClick={() => onOpenRoadmap(item.career)}
                        className="px-3 py-1.5 rounded-lg bg-[#160d2c] hover:bg-[#00f0ff] hover:text-slate-950 text-[#00f0ff] font-bold text-xs retro-mono transition-colors shrink-0 border border-[#00f0ff]"
                      >
                        &gt; VER ROADMAP
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Restart Button */}
            {onRestartTest && (
              <div className="pt-2 text-center">
                <button
                  onClick={onRestartTest}
                  className="px-6 py-2 rounded-xl bg-[#0c071e] hover:bg-rose-950 text-rose-400 hover:text-white font-bold text-xs retro-mono border border-rose-500/40 transition-colors"
                >
                  🔄 RE-START TEST VOCACIONAL
                </button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* User Avatar */}
      {!isBot && (
        <div className="w-10 h-10 rounded-xl bg-[#160d2c] border-2 border-[#ff007f] box-glow-pink flex items-center justify-center shrink-0 mt-1">
          <User className="w-5 h-5 text-[#ff007f]" />
        </div>
      )}

    </div>
  );
};
