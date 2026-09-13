import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { useQuiz } from '../../context/QuizContext';
import { getTopRiasecDimensions, getRankedCareers } from '../../utils/riasecCalculator';
import { CAREERS } from '../../data/careers';
import { RIASEC_PROFILES } from '../../data/riasecProfiles';
import { RiasecRadarChart } from './RiasecRadarChart';
import { CareerCard } from './CareerCard';
import { CareerRoadmapModal } from './CareerRoadmapModal';
import { AiAdvisorChat } from './AiAdvisorChat';
import type { Career } from '../../types';
import { Printer, RotateCcw, Sparkles, Compass, CheckCircle2 } from 'lucide-react';

export const ResultsDashboard: React.FC = () => {
  const { state, resetQuiz, navigateTo } = useQuiz();
  const [selectedRoadmapCareer, setSelectedRoadmapCareer] = useState<Career | null>(null);

  const topDimensions = getTopRiasecDimensions(state.scores);
  const dominantCode = topDimensions[0].code;
  const dominantProfile = RIASEC_PROFILES[dominantCode];

  const rankedCareers = getRankedCareers(state.scores, CAREERS);
  const topCareers = rankedCareers.slice(0, 4); // Top 4 carreras

  useEffect(() => {
    // Disparar confeti de celebración
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#38bdf8', '#a855f7', '#10b981'],
      });
    } catch (e) {
      console.log('Confetti non-critical error', e);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Action Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Test Completado • {state.savedDate || 'Reciente'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Tu Perfil Vocacional & Recomendaciones
          </h1>
        </div>

        <div className="flex items-center gap-3 no-print">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Imprimir Reporte</span>
          </button>

          <button
            onClick={resetQuiz}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-rose-500/40 text-slate-300 hover:text-rose-400 font-semibold text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Repetir Test</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Profile Highlight & Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Profile Card */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Dimensión Principal Dominante
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${dominantProfile.badgeBg}`}>
                Perfil RIASEC #{dominantCode}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              {dominantProfile.name}
            </h2>
            <p className="text-sm font-semibold text-cyan-400 mb-4">
              ✨ "{dominantProfile.tagline}"
            </p>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {dominantProfile.description}
            </p>

            {/* Dominant Traits Chips */}
            <div className="mb-6">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Tus Rasgos de Personalidad Clave:
              </span>
              <div className="flex flex-wrap gap-2">
                {dominantProfile.traits.map((trait, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700"
                  >
                    • {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Profiles Bar */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-4 text-xs text-slate-400">
            <div>
              <span>Perfil Secundario: </span>
              <strong className="text-white">{RIASEC_PROFILES[topDimensions[1].code].name}</strong>
            </div>
            <div>
              <span>Perfil Terciario: </span>
              <strong className="text-white">{RIASEC_PROFILES[topDimensions[2].code].name}</strong>
            </div>
          </div>
        </div>

        {/* Radar Chart Card */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>Espectro Dimensional RIASEC</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Distribución gráfica de tus respuestas en las 6 dimensiones psicológicas.
            </p>
          </div>

          <RiasecRadarChart scores={state.scores} />
        </div>

      </div>

      {/* Recommended Careers Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Coincidencia Vocacional Algorítmica
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Top carreras sugeridas para tu perfil
            </h2>
          </div>
          <button
            onClick={() => navigateTo('explorer')}
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Ver Catálogo Completo</span>
            <Compass className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topCareers.map((item, idx) => (
            <CareerCard
              key={item.career.id}
              career={item.career}
              matchScore={item.matchScore}
              ageGroup={state.ageGroup}
              onOpenRoadmap={(c) => setSelectedRoadmapCareer(c)}
              rank={idx + 1}
            />
          ))}
        </div>
      </div>

      {/* AI Advisor Chat Section */}
      <div className="mb-16">
        <div className="mb-6">
          <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
            Orientación Inteligente Simulado
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Consulta tus dudas con OrientaAI
          </h2>
        </div>

        <AiAdvisorChat
          topDimensionName={dominantProfile.name}
          topCareer={topCareers[0].career}
          scores={state.scores}
        />
      </div>

      {/* Career Roadmap Modal */}
      <CareerRoadmapModal
        career={selectedRoadmapCareer}
        onClose={() => setSelectedRoadmapCareer(null)}
      />

    </div>
  );
};
