import type { Career, QuestionOption, RiasecCode, RiasecScores } from '../types';

export const INITIAL_RIASEC_SCORES: RiasecScores = {
  R: 0,
  I: 0,
  A: 0,
  S: 0,
  E: 0,
  C: 0,
};

export function calculateRiasecScores(answers: Record<number, QuestionOption>): RiasecScores {
  const scores: RiasecScores = { ...INITIAL_RIASEC_SCORES };

  Object.values(answers).forEach((option) => {
    if (!option || !option.riasecScores) return;

    (Object.keys(option.riasecScores) as RiasecCode[]).forEach((code) => {
      const weight = option.riasecScores[code] || 0;
      scores[code] += weight;
    });
  });

  return scores;
}

export function getTopRiasecDimensions(scores: RiasecScores): { code: RiasecCode; score: number }[] {
  const entries = (Object.keys(scores) as RiasecCode[]).map((code) => ({
    code,
    score: scores[code],
  }));

  return entries.sort((a, b) => b.score - a.score);
}

export function calculateCareerMatchScore(scores: RiasecScores, career: Career): number {
  const primaryScore = scores[career.riasecPrimary] || 0;
  const secondaryScore = scores[career.riasecSecondary] || 0;
  
  // Encontrar el puntaje máximo teórico posible en las respuestas
  const maxPossibleScore = Math.max(...Object.values(scores), 1);
  
  // Ponderación: 65% primaria, 35% secundaria
  const weighted = (primaryScore * 0.65) + (secondaryScore * 0.35);
  const matchPercentage = Math.round((weighted / maxPossibleScore) * 100);

  // Normalizar entre 60% y 98% para una experiencia realista y motivadora
  const clamped = Math.min(Math.max(matchPercentage, 62), 98);
  return clamped;
}

export function getRankedCareers(scores: RiasecScores, careers: Career[]): { career: Career; matchScore: number }[] {
  const ranked = careers.map((career) => ({
    career,
    matchScore: calculateCareerMatchScore(scores, career),
  }));

  return ranked.sort((a, b) => b.matchScore - a.matchScore);
}
