import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AgeGroup, QuestionOption, QuizState } from '../types';
import { calculateRiasecScores, INITIAL_RIASEC_SCORES } from '../utils/riasecCalculator';
import { QUESTIONS } from '../data/questions';

interface QuizContextType {
  state: QuizState;
  setAgeGroup: (ageGroup: AgeGroup) => void;
  startQuiz: () => void;
  selectOption: (questionId: number, option: QuestionOption) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  finishQuiz: () => void;
  resetQuiz: () => void;
  navigateTo: (step: QuizState['currentStep']) => void;
  totalQuestions: number;
}

const STORAGE_KEY = 'vocational_test_2025_state';

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<QuizState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading saved state', e);
    }
    return {
      ageGroup: null,
      currentStep: 'hero',
      currentQuestionIndex: 0,
      answers: {},
      scores: INITIAL_RIASEC_SCORES,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving state', e);
    }
  }, [state]);

  const setAgeGroup = (ageGroup: AgeGroup) => {
    setState((prev) => ({
      ...prev,
      ageGroup,
      currentStep: 'quiz',
      currentQuestionIndex: 0,
    }));
  };

  const startQuiz = () => {
    if (!state.ageGroup) {
      setState((prev) => ({ ...prev, currentStep: 'onboarding' }));
    } else {
      setState((prev) => ({ ...prev, currentStep: 'quiz' }));
    }
  };

  const selectOption = (questionId: number, option: QuestionOption) => {
    setState((prev) => {
      const updatedAnswers = { ...prev.answers, [questionId]: option };
      const updatedScores = calculateRiasecScores(updatedAnswers);
      return {
        ...prev,
        answers: updatedAnswers,
        scores: updatedScores,
      };
    });
  };

  const nextQuestion = () => {
    setState((prev) => {
      if (prev.currentQuestionIndex < QUESTIONS.length - 1) {
        return { ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 };
      }
      return { ...prev, currentStep: 'results' };
    });
  };

  const prevQuestion = () => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.max(0, prev.currentQuestionIndex - 1),
    }));
  };

  const finishQuiz = () => {
    setState((prev) => ({
      ...prev,
      currentStep: 'results',
      savedDate: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    }));
  };

  const resetQuiz = () => {
    const newState: QuizState = {
      ageGroup: null,
      currentStep: 'hero',
      currentQuestionIndex: 0,
      answers: {},
      scores: INITIAL_RIASEC_SCORES,
    };
    setState(newState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const navigateTo = (step: QuizState['currentStep']) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  };

  return (
    <QuizContext.Provider
      value={{
        state,
        setAgeGroup,
        startQuiz,
        selectOption,
        nextQuestion,
        prevQuestion,
        finishQuiz,
        resetQuiz,
        navigateTo,
        totalQuestions: QUESTIONS.length,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
