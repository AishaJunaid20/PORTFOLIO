import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

interface ProjectsPageProps {
  onBackHome: () => void;
  onGoContact: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Agents',
  'Python & Streamlit',
  'Web Development',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onBackHome,
  onGoContact,
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      {/* Dedicated Projects Page Header */}
      <section className="bg-[#060E1F] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight text-balance">
                Projects
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Selected applications across Artificial Intelligence, multi-agent systems,
                Python &amp; Streamlit utilities, and responsive web development—each linked to
                its live deployment and source repository.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-sky-500 text-[#051126] hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Discuss a Collaboration</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar & Project Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-slate-200/90"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#060E1F] text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-slate-500 tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS_DATA.length} projects
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
