import React from 'react';
import { EDUCATION_JOURNEY } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1628] tracking-tight">
            Education &amp; Learning Journey
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Academic computer science studies paired with dedicated technical programs in
            Artificial Intelligence, Data Science, and emerging software architectures.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {EDUCATION_JOURNEY.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200/90 bg-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:border-sky-200 transition-colors duration-150"
            >
              <div className="md:col-span-4 flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums text-xs font-medium text-sky-700">
                    {item.index}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0A1628] tracking-tight">
                  {item.institution}
                </h3>
              </div>

              <div className="md:col-span-8">
                <p className="text-base font-semibold text-slate-800">
                  {item.program}
                </p>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
