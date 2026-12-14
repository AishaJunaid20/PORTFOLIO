import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onConnect: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onConnect,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#060E1F] text-white border-b border-white/10"
    >
      {/* Subtle, restrained soft-blue radial ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 75% 25%, rgba(14, 165, 233, 0.11), transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Primary Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm sm:text-base font-medium text-sky-300 tracking-wide">
              {HERO_DATA.name}
              <span aria-hidden="true" className="mx-2 text-slate-500">
                /
              </span>
              <span className="text-slate-300 font-normal">{HERO_DATA.roleTitle}</span>
            </p>

            <h1 className="mt-5 font-display font-semibold text-white tracking-tight text-balance text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
              {HERO_DATA.headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {HERO_DATA.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold bg-sky-500 text-[#051126] hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onConnect}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-slate-100 border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-sky-400/40 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Let&apos;s Connect
              </button>
            </div>
          </div>

          {/* Right Column: Intelligent Systems Visual & Focus Panel */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-white/10 bg-[#0B1730] overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] w-full bg-[#081226] overflow-hidden">
                {!imageError ? (
                  <img
                    src={HERO_DATA.heroImage}
                    alt="Minimalist architectural visualization of intelligent systems and connected nodes"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#08142B] via-[#0E2448] to-[#08142B] p-6">
                    <svg
                      viewBox="0 0 320 180"
                      className="w-full h-full opacity-75"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M30 130 L120 70 L210 100 L290 40"
                        stroke="#38BDF8"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M50 50 L140 120 L250 55"
                        stroke="#0284C7"
                        strokeWidth="1"
                      />
                      <circle cx="120" cy="70" r="4" fill="#38BDF8" />
                      <circle cx="210" cy="100" r="4" fill="#38BDF8" />
                      <circle cx="140" cy="120" r="3.5" fill="#7DD3FC" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between border-t border-white/10">
                <div>
                  <h2 className="text-sm font-semibold text-white tracking-tight">
                    Core Engineering Focus
                  </h2>
                  <ul className="mt-4 divide-y divide-white/10">
                    {HERO_DATA.focusAreas.map((area, index) => (
                      <li
                        key={area}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3 text-sm text-slate-300"
                      >
                        <span className="font-mono tabular-nums text-xs text-sky-400 shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
