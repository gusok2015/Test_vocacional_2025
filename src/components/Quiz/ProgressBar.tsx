import React from 'react';

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
  category: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentQuestion,
  totalQuestions,
  category,
}) => {
  const percentage = Math.round((currentQuestion / totalQuestions) * 100);

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between text-xs font-semibold mb-2 text-slate-400">
        <span className="text-cyan-400 font-bold uppercase tracking-wider">
          Categoría: {category}
        </span>
        <span>
          Pregunta <strong className="text-white">{currentQuestion}</strong> de{' '}
          <strong className="text-white">{totalQuestions}</strong> ({percentage}%)
        </span>
      </div>

      {/* Progress Track */}
      <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out shadow-lg shadow-indigo-500/30"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
