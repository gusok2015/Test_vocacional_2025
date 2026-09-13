import React from 'react';
import { QuizProvider, useQuiz } from './context/QuizContext';
import { Navbar } from './components/Navbar';
import { ChatBotContainer } from './components/ChatBot/ChatBotContainer';
import { CareerExplorer } from './components/Explorer/CareerExplorer';
import { AnimatedBackground } from './components/AnimatedBackground';

const MainContent: React.FC = () => {
  const { state } = useQuiz();

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col justify-between text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative">
      
      {/* Animated Fluid Blue Background Layer (Moving, No Watermark) */}
      <AnimatedBackground />

      <Navbar />

      <main className="flex-1 overflow-hidden flex flex-col relative z-10">
        {state.currentStep === 'explorer' ? (
          <div className="flex-1 overflow-y-auto">
            <CareerExplorer />
          </div>
        ) : (
          <ChatBotContainer />
        )}
      </main>

      {/* Compact Footer */}
      <footer className="h-8 shrink-0 no-print border-t border-[#00f0ff]/20 bg-[#020718]/80 backdrop-blur-md px-4 flex items-center justify-between text-[11px] text-slate-400 relative z-10">
        <span className="retro-mono">© 2025 VocacioNext Bot • Asistente Vocacional Conversacional RIASEC</span>
        <span className="retro-mono text-[#00f0ff]">// SYS_FLUID_BG</span>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <QuizProvider>
      <MainContent />
    </QuizProvider>
  );
}

export default App;
