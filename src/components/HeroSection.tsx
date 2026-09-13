import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Users, BarChart3, GraduationCap, Compass } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export const HeroSection: React.FC = () => {
  const { startQuiz, navigateTo } = useQuiz();

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex items-center justify-center py-16">
      
      {/* Dynamic Background Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md animate-pulse-slow">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Test Vocacional de Nueva Generación • Modelo Científico RIASEC</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
          Descubre tu carrera ideal con la potencia del{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Modelo RIASEC & IA
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñado para personas de <strong className="text-white">todas las edades</strong>: ya sea que estés finalizando la secundaria, buscando especialización universitaria, planeando un cambio de carrera o reinventándote profesionalmente.
        </p>

        {/* CTA Button Group */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={startQuiz}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 group"
          >
            <span>Iniciar Test Gratuito</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => navigateTo('explorer')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-slate-500 text-slate-200 font-semibold text-base backdrop-blur-md transition-all hover:bg-slate-800/80 flex items-center justify-center gap-2"
          >
            <Compass className="w-5 h-5 text-cyan-400" />
            <span>Explorar Carreras y Salarios</span>
          </button>
        </div>

        {/* Key Highlights Grid */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Modelo RIASEC Completo</h3>
            <p className="text-sm text-slate-400">
              Evaluación basada en 6 dimensiones psicológicas de Holland: Realista, Investigativo, Artístico, Social, Emprendedor y Convencional.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Sin Límite de Edad</h3>
            <p className="text-sm text-slate-400">
              Recomendaciones y consejos personalizados según tu etapa de vida: desde estudiantes de 15 años hasta líderes de 50+ años.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4">
              <Cpu className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">OrientaAI Assistant</h3>
            <p className="text-sm text-slate-400">
              Asistente interactivo inteligente integrado para responder dudas en tiempo real sobre las carreras recomendadas y el mercado laboral.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Roadmaps 1-3 Años</h3>
            <p className="text-sm text-slate-400">
              Rutas de aprendizaje paso a paso trimestre a trimestre con cursos sugeridos, proyectos prácticos y estimaciones salariales.
            </p>
          </div>

        </div>

        {/* Footer Trust Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 flex flex-wrap items-center justify-center gap-8 text-slate-400 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>100% Gratuito y Confidencial</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Actualizado con Demandas Laborales 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Resultados Exportables a PDF</span>
          </div>
        </div>

      </div>
    </div>
  );
};
