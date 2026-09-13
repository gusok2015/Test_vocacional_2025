import React from 'react';
import type { Career, AgeGroup } from '../../types';
import { DollarSign, TrendingUp, Laptop, Map, ChevronRight, Sparkles } from 'lucide-react';
import { RIASEC_PROFILES } from '../../data/riasecProfiles';

interface CareerCardProps {
  career: Career;
  matchScore: number;
  ageGroup: AgeGroup | null;
  onOpenRoadmap: (career: Career) => void;
  rank: number;
}

export const CareerCard: React.FC<CareerCardProps> = ({
  career,
  matchScore,
  ageGroup,
  onOpenRoadmap,
  rank,
}) => {
  const primaryProfile = RIASEC_PROFILES[career.riasecPrimary];
  const secondaryProfile = RIASEC_PROFILES[career.riasecSecondary];

  const ageGroupLabels: Record<AgeGroup, string> = {
    teen: 'Consejo para Estudiantes (15-18)',
    young_adult: 'Consejo para Jóvenes Adultos (19-25)',
    career_changer: 'Consejo para Reinvención de Carrera',
    senior_learner: 'Consejo para Seniors & Mentores',
  };

  const adviceText = ageGroup ? career.ageGroupAdvice[ageGroup] : career.ageGroupAdvice.young_adult;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 hover:border-indigo-500/40 transition-all duration-300 shadow-xl backdrop-blur-md flex flex-col justify-between group">
      <div>
        {/* Card Header & Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 font-extrabold text-xs flex items-center justify-center text-slate-300">
              #{rank}
            </span>
            <span className="text-xs font-semibold text-slate-400 px-3 py-1 bg-slate-950/60 rounded-full border border-slate-800">
              {career.area}
            </span>
          </div>

          {/* Match Score Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{matchScore}% Compatibilidad</span>
          </div>
        </div>

        {/* Career Title */}
        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
          {career.title}
        </h3>

        {/* Career Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6">
          {career.description}
        </p>

        {/* RIASEC Profile Traits */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${primaryProfile.badgeBg}`}>
            Primario: {primaryProfile.name.split(' ')[0]}
          </span>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${secondaryProfile.badgeBg}`}>
            Secundario: {secondaryProfile.name.split(' ')[0]}
          </span>
        </div>

        {/* Key Attributes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/80 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Estimado Salarial</span>
              <span className="font-semibold">{career.salaryRange}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Demanda Laboral</span>
              <span className="font-semibold text-cyan-300">{career.demandLevel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <Laptop className="w-4 h-4 text-purple-400 shrink-0" />
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Modalidad</span>
              <span className="font-semibold">{career.modality}</span>
            </div>
          </div>
        </div>

        {/* Age Specific Advice Callout */}
        <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 text-xs mb-6">
          <p className="font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>{ageGroup ? ageGroupLabels[ageGroup] : 'Consejo Personalizado'}:</span>
          </p>
          <p className="text-slate-300 leading-relaxed italic">
            "{adviceText}"
          </p>
        </div>

        {/* Key Skills Tags */}
        <div className="mb-6">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Competencias Clave:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {career.keySkills.map((skill, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <button
        onClick={() => onOpenRoadmap(career)}
        className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 border border-slate-700 hover:border-indigo-500 shadow-md group/btn"
      >
        <Map className="w-4 h-4 text-cyan-400 group-hover/btn:text-white transition-colors" />
        <span>Ver Hoja de Ruta de Estudio (Roadmap)</span>
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};
