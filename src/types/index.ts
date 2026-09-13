export type AgeGroup = 'teen' | 'young_adult' | 'career_changer' | 'senior_learner';

export type RiasecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface RiasecScores {
  R: number; // Realista
  I: number; // Investigativo
  A: number; // Artístico
  S: number; // Social
  E: number; // Emprendedor
  C: number; // Convencional
}

export interface QuestionOption {
  id: string;
  text: string;
  riasecScores: Partial<Record<RiasecCode, number>>;
  iconName?: string;
}

export interface Question {
  id: number;
  title: string;
  subtitle?: string;
  category: string;
  options: QuestionOption[];
}

export interface CareerRoadmapPhase {
  phase: string;
  title: string;
  description: string;
  steps: string[];
}

export interface Career {
  id: string;
  title: string;
  area: string;
  description: string;
  riasecPrimary: RiasecCode;
  riasecSecondary: RiasecCode;
  salaryRange: string;
  demandLevel: 'Alta' | 'Muy Alta' | 'Exponencial';
  modality: 'Remoto' | 'Híbrido' | 'Presencial';
  studyDuration: string;
  keySkills: string[];
  roadmap: CareerRoadmapPhase[];
  ageGroupAdvice: Record<AgeGroup, string>;
  recommendedCourses: string[];
}

export interface RiasecDimensionDetail {
  code: RiasecCode;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  color: string;
  badgeBg: string;
}

export interface QuizState {
  ageGroup: AgeGroup | null;
  currentStep: 'hero' | 'onboarding' | 'quiz' | 'results' | 'explorer';
  currentQuestionIndex: number;
  answers: Record<number, QuestionOption>; // questionId -> chosenOption
  scores: RiasecScores;
  savedDate?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
