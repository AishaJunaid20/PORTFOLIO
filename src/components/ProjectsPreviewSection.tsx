import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

interface ProjectsPreviewSectionProps {
  onOpenProjectsPage: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsPreviewSection: React.FC<ProjectsPreviewSectionProps> = ({
  onOpenProjectsPage,
  onSelectProject,
}) => {
  const featuredProjects = PROJECTS_DATA.slice(0, 3);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1628] tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Practical applications built with Google Gemini AI, multi-agent Python workflows,
              Streamlit, and modern web technologies.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProjectsPage}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#060E1F] text-white hover:bg-[#0D2147] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span>View All {PROJECTS_DATA.length} Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
