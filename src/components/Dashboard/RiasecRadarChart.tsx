import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { RiasecScores } from '../../types';
import { RIASEC_PROFILES } from '../../data/riasecProfiles';

interface RiasecRadarChartProps {
  scores: RiasecScores;
}

export const RiasecRadarChart: React.FC<RiasecRadarChartProps> = ({ scores }) => {
  const data = [
    {
      subject: 'Realista (R)',
      fullSubject: 'Realista (Doers)',
      score: scores.R || 0,
      color: RIASEC_PROFILES.R.color,
    },
    {
      subject: 'Investigativo (I)',
      fullSubject: 'Investigativo (Thinkers)',
      score: scores.I || 0,
      color: RIASEC_PROFILES.I.color,
    },
    {
      subject: 'Artístico (A)',
      fullSubject: 'Artístico (Creators)',
      score: scores.A || 0,
      color: RIASEC_PROFILES.A.color,
    },
    {
      subject: 'Social (S)',
      fullSubject: 'Social (Helpers)',
      score: scores.S || 0,
      color: RIASEC_PROFILES.S.color,
    },
    {
      subject: 'Emprendedor (E)',
      fullSubject: 'Emprendedor (Persuaders)',
      score: scores.E || 0,
      color: RIASEC_PROFILES.E.color,
    },
    {
      subject: 'Convencional (C)',
      fullSubject: 'Convencional (Organizers)',
      score: scores.C || 0,
      color: RIASEC_PROFILES.C.color,
    },
  ];

  return (
    <div className="w-full h-[340px] sm:h-[400px] relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#334155" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 'dataMax + 2']}
            tick={{ fill: '#64748b', fontSize: 10 }}
          />
          <Radar
            name="Tu Perfil Vocacional"
            dataKey="score"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.45}
            dot={{ r: 4, fill: '#38bdf8', stroke: '#0284c7', strokeWidth: 2 }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl backdrop-blur-md">
                    <p className="text-sm font-bold text-white mb-1">{item.fullSubject}</p>
                    <p className="text-xs font-semibold text-cyan-400">
                      Puntuación obtenida: <strong className="text-white text-sm">{item.score} pts</strong>
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
