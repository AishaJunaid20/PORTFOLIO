import React from 'react';
import { ABOUT_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Section Heading & Positioning */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1628] tracking-tight">
              {ABOUT_DATA.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium text-slate-700 leading-snug text-balance">
              {ABOUT_DATA.lead}
            </p>
            <div className="mt-6 w-12 h-0.5 bg-sky-600" aria-hidden="true" />
          </div>

          {/* Right Column: Narrative Prose & Structured Pillars */}
          <div className="lg:col-span-8">
            <div className="space-y-5 text-slate-600 text-base leading-[1.7] max-w-3xl">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {ABOUT_DATA.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="text-xs font-semibold text-sky-700 tracking-wide">
                    {pillar.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#0A1628] leading-snug">
                    {pillar.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
