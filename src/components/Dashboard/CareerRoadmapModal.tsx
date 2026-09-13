import React from 'react';
import type { Career } from '../../types';
import { X, Map, BookOpen, CheckCircle, Clock, Award } from 'lucide-react';

interface CareerRoadmapModalProps {
  career: Career | null;
  onClose: () => void;
}

export const CareerRoadmapModal: React.FC<CareerRoadmapModalProps> = ({ career, onClose }) => {
  if (!career) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
            <Map className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Hoja de Ruta Profesional • Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {career.title}
            </h2>
          </div>
        </div>

        <p className="text-sm text-slate-300 mt-2 mb-6 leading-relaxed">
          Plan estructurado paso a paso para dominar esta especialización y alcanzar empleabilidad en el mercado actual.
        </p>

        {/* Duration & Recommended Degree */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="block text-slate-400 text-xs font-medium">Duración Estimada:</span>
              <span className="text-sm font-bold text-white">{career.studyDuration}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <span className="block text-slate-400 text-xs font-medium">Modalidad de Trabajo:</span>
              <span className="text-sm font-bold text-white">{career.modality} ({career.salaryRange})</span>
            </div>
          </div>
        </div>

        {/* Recommended Formations */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-400" />
            <span>Formaciones y Títulos Recomendados:</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {career.recommendedCourses.map((course, idx) => (
              <span
                key={idx}
                className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        {/* Phases Timeline */}
        <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-800">
          {career.roadmap.map((phase, idx) => (
            <div key={idx} className="relative pl-10">
              
              {/* Timeline Icon Badge */}
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-xs font-bold text-cyan-400">
                {idx + 1}
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                  {phase.phase}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  {phase.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {phase.description}
                </p>

                <ul className="space-y-2">
                  {phase.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Action Footer */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-lg"
          >
            Entendido, cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
