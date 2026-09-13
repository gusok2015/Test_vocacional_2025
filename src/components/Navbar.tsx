import React from 'react';
import { Gamepad2, Search, Terminal } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export const Navbar: React.FC = () => {
  const { state, navigateTo } = useQuiz();

  return (
    <header className="h-16 shrink-0 z-50 backdrop-blur-xl bg-[#0c071e]/90 border-b border-[#00f0ff]/30 transition-all duration-300 relative">
      
      {/* Top Neon Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff007f] via-[#00f0ff] to-[#ffbe0b]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        
        {/* Retro Logo */}
        <div 
          onClick={() => navigateTo('hero')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          {/* Retro Arcade Icon Badge */}
          <div className="w-10 h-10 rounded-xl bg-[#160d2c] border-2 border-[#00f0ff] box-glow-cyan flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <Gamepad2 className="w-5 h-5 text-[#00f0ff] group-hover:rotate-12 transition-transform duration-300" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="retro-font text-2xl tracking-wider text-white neon-glow-cyan">
                VocacioNext <span className="text-[#ff007f] neon-glow-pink">Bot</span>
              </span>
            </div>
            <p className="text-[10px] retro-mono text-[#00f0ff]/70 tracking-widest hidden sm:block">
              // SYS_RIASEC_BOT.EXE • CYBER MENTOR
            </p>
          </div>
        </div>

        {/* Retro Navigation Buttons */}
        <nav className="flex items-center gap-2">
          <button
            onClick={() => navigateTo('hero')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs retro-mono font-bold uppercase rounded-lg border transition-all ${
              state.currentStep === 'hero' || state.currentStep === 'quiz'
                ? 'text-[#00f0ff] bg-[#00f0ff]/10 border-[#00f0ff] box-glow-cyan' 
                : 'text-slate-400 border-slate-800 hover:text-white hover:border-[#00f0ff]/50'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>&gt; CHAT_BOT</span>
          </button>

          <button
            onClick={() => navigateTo('explorer')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs retro-mono font-bold uppercase rounded-lg border transition-all ${
              state.currentStep === 'explorer' 
                ? 'text-[#ff007f] bg-[#ff007f]/10 border-[#ff007f] box-glow-pink' 
                : 'text-slate-400 border-slate-800 hover:text-white hover:border-[#ff007f]/50'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#ff007f]" />
            <span>&gt; CATALOGO</span>
          </button>
        </nav>

      </div>
    </header>
  );
};
