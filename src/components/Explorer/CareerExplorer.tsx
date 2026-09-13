import React, { useState } from 'react';
import { CAREERS } from '../../data/careers';
import type { Career } from '../../types';
import { CareerRoadmapModal } from '../Dashboard/CareerRoadmapModal';
import { Search, Map, Terminal } from 'lucide-react';
import { RIASEC_PROFILES } from '../../data/riasecProfiles';

export const CareerExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState<string>('all');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [selectedRoadmapCareer, setSelectedRoadmapCareer] = useState<Career | null>(null);

  const areas = Array.from(new Set(CAREERS.map((c) => c.area)));

  const filteredCareers = CAREERS.filter((career) => {
    const matchesSearch =
      career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.keySkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesModality =
      selectedModality === 'all' || career.modality.toLowerCase() === selectedModality.toLowerCase();

    const matchesArea = selectedArea === 'all' || career.area === selectedArea;

    return matchesSearch && matchesModality && matchesArea;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#160d2c] border border-[#00f0ff]/40 text-[#00f0ff] text-xs retro-mono font-bold mb-3 box-glow-cyan">
          <Terminal className="w-4 h-4 text-[#00f0ff]" />
          <span>// DATABASE_CARRERAS_2025.DAT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight retro-font neon-glow-cyan">
          CATÁLOGO DE CARRERAS
        </h1>
        <p className="mt-2 text-slate-300 text-sm retro-mono">
          Filtra profesiones tecnológicas, científicas y de negocios del siglo XXI.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#160d2c] border-2 border-[#00f0ff]/50 rounded-2xl p-4 sm:p-5 mb-8 shadow-xl backdrop-blur-xl flex flex-col md:flex-row gap-4 items-center justify-between box-glow-cyan">
        
        {/* Search Input */}
        <div className="relative w-full md:w-1/2">
          <Search className="w-4 h-4 text-[#00f0ff] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar habilidad o carrera (ej. React, SQL, Figma)..."
            className="w-full pl-11 pr-4 py-2.5 bg-[#0c071e] border border-[#00f0ff]/40 rounded-xl text-white text-xs retro-mono focus:outline-none focus:border-[#00f0ff] transition-colors placeholder:text-slate-500"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Modality Filter */}
          <select
            value={selectedModality}
            onChange={(e) => setSelectedModality(e.target.value)}
            className="px-3 py-2.5 bg-[#0c071e] border border-[#00f0ff]/40 rounded-xl text-slate-300 text-xs retro-mono focus:outline-none focus:border-[#00f0ff] transition-colors cursor-pointer"
          >
            <option value="all">Todas las Modalidades</option>
            <option value="remoto">100% Remoto</option>
            <option value="híbrido">Híbrido</option>
            <option value="presencial">Presencial</option>
          </select>

          {/* Area Filter */}
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="px-3 py-2.5 bg-[#0c071e] border border-[#00f0ff]/40 rounded-xl text-slate-300 text-xs retro-mono focus:outline-none focus:border-[#00f0ff] transition-colors cursor-pointer"
          >
            <option value="all">Todas las Áreas</option>
            {areas.map((area, idx) => (
              <option key={idx} value={area}>
                {area}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Career Grid */}
      {filteredCareers.length === 0 ? (
        <div className="text-center py-16 bg-[#160d2c] rounded-2xl border border-slate-800">
          <p className="text-base text-slate-400 font-semibold mb-2 retro-mono">No se encontraron carreras con los filtros seleccionados.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedModality('all');
              setSelectedArea('all');
            }}
            className="text-xs text-[#00f0ff] hover:underline font-bold retro-mono"
          >
            &gt; Restablecer filtros de búsqueda
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career) => {
            const primaryProfile = RIASEC_PROFILES[career.riasecPrimary];

            return (
              <div
                key={career.id}
                className="bg-[#160d2c]/90 border-2 border-[#00f0ff]/30 hover:border-[#00f0ff] rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:scale-[1.01]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-[#00f0ff] px-2.5 py-0.5 bg-[#00f0ff]/10 rounded border border-[#00f0ff]/30 retro-mono">
                      {career.area}
                    </span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#ff007f]/20 text-[#ff007f] border border-[#ff007f]/40">
                      {primaryProfile.name.split(' ')[0]}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#00f0ff] transition-colors mb-2 retro-mono">
                    {career.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3 retro-mono">
                    {career.description}
                  </p>

                  <div className="space-y-1.5 mb-4 text-xs p-3 rounded-xl bg-[#0c071e] border border-slate-800 retro-mono">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-500">Estimado Salario:</span>
                      <span className="font-bold text-[#ffbe0b]">{career.salaryRange}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-500">Modalidad:</span>
                      <span className="font-semibold">{career.modality}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {career.keySkills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#0c071e] text-slate-400 border border-slate-800 retro-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedRoadmapCareer(career)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0c071e] hover:bg-[#00f0ff] hover:text-slate-950 text-[#00f0ff] font-bold text-xs retro-mono transition-colors flex items-center justify-center gap-2 border border-[#00f0ff]/40"
                >
                  <Map className="w-3.5 h-3.5" />
                  <span>&gt; VER ROADMAP DE ESTUDIO</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Roadmap Modal */}
      <CareerRoadmapModal
        career={selectedRoadmapCareer}
        onClose={() => setSelectedRoadmapCareer(null)}
      />

    </div>
  );
};
