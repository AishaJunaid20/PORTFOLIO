import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#F4F7FB] py-20 lg:py-24 border-y border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1628] tracking-tight">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Core capabilities in Python and Artificial Intelligence alongside active exploration in
            agentic workflows and intelligent systems engineering.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-xl border border-slate-200/90 p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0A1628] tracking-tight">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                  {category.subtitle}
                </p>

                <ul className="mt-6 border-t border-slate-100 divide-y divide-slate-100">
                  {category.items.map((skill, index) => (
                    <li
                      key={skill}
                      className="py-3 flex items-center justify-between gap-4 text-sm font-medium text-slate-800"
                    >
                      <span>{skill}</span>
                      <span className="font-mono tabular-nums text-xs text-slate-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
