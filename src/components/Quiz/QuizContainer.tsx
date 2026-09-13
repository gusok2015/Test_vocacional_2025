import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { QUESTIONS } from '../../data/questions';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

export const QuizContainer: React.FC = () => {
  const {
    state,
    selectOption,
    nextQuestion,
    prevQuestion,
    finishQuiz,
    totalQuestions,
  } = useQuiz();

  const currentQuestion = QUESTIONS[state.currentQuestionIndex];
  const selectedOption = state.answers[currentQuestion.id];
  const isLastQuestion = state.currentQuestionIndex === totalQuestions - 1;
  const canProceed = !!selectedOption;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      
      {/* Progress Header */}
      <ProgressBar
        currentQuestion={state.currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        category={currentQuestion.category}
      />

      {/* Main Question Card */}
      <QuestionCard
        question={currentQuestion}
        selectedOption={selectedOption}
        onSelectOption={(option) => selectOption(currentQuestion.id, option)}
      />

      {/* Footer Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between gap-4">
        
        {/* Previous Button */}
        <button
          onClick={prevQuestion}
          disabled={state.currentQuestionIndex === 0}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm transition-all ${
            state.currentQuestionIndex === 0
              ? 'opacity-0 pointer-events-none'
              : 'bg-slate-900 border border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        {/* Next / Finish Button */}
        {isLastQuestion ? (
          <button
            onClick={finishQuiz}
            disabled={!canProceed}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-base shadow-xl transition-all ${
              canProceed
                ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-emerald-500/25 hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            <span>Ver Resultados del Test</span>
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            disabled={!canProceed}
            className={`flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base shadow-xl transition-all ${
              canProceed
                ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30 hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
            }`}
          >
            <span>Siguiente</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}

      </div>
    </div>
  );
};
