import React from 'react';
import type { Question, QuestionOption } from '../../types';
import { CheckCircle2 } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedOption: QuestionOption | undefined;
  onSelectOption: (option: QuestionOption) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
}) => {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl transition-all">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-2">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="text-sm text-slate-400 mb-8 font-medium">
          {question.subtitle}
        </p>
      )}

      <div className="space-y-4">
        {question.options.map((option, index) => {
          const isSelected = selectedOption?.id === option.id;
          const letter = String.fromCharCode(65 + index); // A, B, C, D, E, F

          return (
            <div
              key={option.id}
              onClick={() => onSelectOption(option)}
              className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 select-none ${
                isSelected
                  ? 'bg-indigo-950/50 border-cyan-400 text-white shadow-lg shadow-indigo-500/10 scale-[1.01]'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-600 hover:bg-slate-900/60'
              }`}
            >
              {/* Option Index Badge */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/40'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {letter}
              </div>

              {/* Option Text */}
              <div className="flex-1 pt-1">
                <p className={`text-base sm:text-lg leading-snug font-medium ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {option.text}
                </p>
              </div>

              {/* Selection Check Icon */}
              {isSelected && (
                <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0 self-center animate-in fade-in zoom-in duration-200" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
