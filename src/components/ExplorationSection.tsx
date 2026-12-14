import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TECHNICAL_EXPLORATIONS } from '../data/portfolioData';

interface ExplorationSectionProps {
  onOpenProjects: () => void;
}

export const ExplorationSection: React.FC<ExplorationSectionProps> = ({
  onOpenProjects,
}) => {
  return (
    <section
      id="exploration"
      className="bg-[#060E1F] text-white py-20 lg:py-24 border-y border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Experience &amp; Technical Exploration
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Practical technical focus areas where I am actively experimenting, building fluency,
            and studying intelligent system design.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_EXPLORATIONS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/10 bg-[#0B1730] p-7 hover:border-sky-400/35 transition-colors duration-200 flex flex-col"
            >
              <span className="font-mono tabular-nums text-xs font-medium text-sky-400">
                {item.index}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white tracking-tight leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* 6th architectural slot linking directly to the dedicated Projects Page */}
          <div className="rounded-xl border border-sky-400/25 bg-[#0D1E3D] p-7 flex flex-col justify-between">
            <div>
              <span className="font-mono tabular-nums text-xs font-medium text-sky-300">
                06
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white tracking-tight leading-snug">
                Deployed Projects &amp; Repositories
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                Explore live Streamlit apps, Vercel deployments, and multi-agent Python systems
                with full source code links.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={onOpenProjects}
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                <span>Open Projects Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
