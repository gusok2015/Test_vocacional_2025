import React from 'react';
import { GraduationCap, Rocket, RefreshCw, Lightbulb, ArrowRight, UserCheck } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import type { AgeGroup } from '../types';

export const AgeSelectionModal: React.FC = () => {
  const { setAgeGroup, navigateTo } = useQuiz();

  const ageOptions: {
    id: AgeGroup;
    title: string;
    range: string;
    description: string;
    icon: React.ElementType;
    color: string;
    borderColor: string;
    bgColor: string;
  }[] = [
    {
      id: 'teen',
      title: 'Estudiante / Primer Empleo',
      range: '15 - 18 años',
      description: 'Terminando la secundaria o evaluando ingresos a universidades, tecnicaturas y primeras experiencias académicas.',
      icon: GraduationCap,
      color: 'text-cyan-400',
      borderColor: 'hover:border-cyan-500/50',
      bgColor: 'bg-cyan-500/10',
    },
    {
      id: 'young_adult',
      title: 'Joven Adulto & Especialización',
      range: '19 - 25 años',
      description: 'Buscando aceleración profesional, Bootcamps de alto impacto, empleos remotos o especialización universitaria.',
      icon: Rocket,
      color: 'text-indigo-400',
      borderColor: 'hover:border-indigo-500/50',
      bgColor: 'bg-indigo-500/10',
    },
    {
      id: 'career_changer',
      title: 'Reinvención / Cambio de Carrera',
      range: '26 - 45 años',
      description: 'Deseando migrar de industria, reconvertir habilidades previas hacia el sector tecnológico, creativo o de negocios.',
      icon: RefreshCw,
      color: 'text-purple-400',
      borderColor: 'hover:border-purple-500/50',
      bgColor: 'bg-purple-500/10',
    },
    {
      id: 'senior_learner',
      title: 'Desarrollo Personal & Senior',
      range: '46+ años',
      description: 'Interesado en mentores, consultoría estratégica, proyectos de impacto social y aprendizaje continuo sin límites de edad.',
      icon: Lightbulb,
      color: 'text-amber-400',
      borderColor: 'hover:border-amber-500/50',
      bgColor: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold mb-4 border border-slate-700">
          <UserCheck className="w-4 h-4 text-cyan-400" />
          <span>Paso 1 de 2 • Selección de Etapa</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          ¿En qué etapa de tu vida te encuentras actualmente?
        </h2>
        <p className="mt-3 text-slate-400 text-base max-w-xl mx-auto">
          Adaptaremos las preguntas del test y las recomendaciones de carreras a tu contexto específico.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ageOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.id}
              onClick={() => setAgeGroup(option.id)}
              className={`p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-left transition-all duration-300 ${option.borderColor} hover:scale-[1.02] hover:bg-slate-900/90 group flex flex-col justify-between shadow-xl cursor-pointer`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${option.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${option.color}`} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {option.range}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {option.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {option.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Seleccionar y Continuar</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => navigateTo('hero')}
          className="text-xs text-slate-500 hover:text-slate-300 underline transition-colors"
        >
          Volver a la página de inicio
        </button>
      </div>
    </div>
  );
};
