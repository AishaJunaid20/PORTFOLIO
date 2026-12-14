import React, { useEffect, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisualFrame } from './ProjectCard';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasImage = Boolean(project.imageUrl && project.imageUrl.trim() !== '') && !imageError;
  const primaryProjectUrl = project.liveDemoUrl || project.githubUrl;
  const hasLiveDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim() !== '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040A17]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono tabular-nums font-medium text-sky-700">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-[#060E1F]">
            {hasImage ? (
              <img
                src={project.imageUrl}
                alt={`${project.title} preview`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <ProjectVisualFrame
                theme={project.visualTheme}
                title={project.title}
                subtitle={project.subtitle}
                liveHost={hasLiveDemo ? new URL(project.liveDemoUrl).hostname : 'github.com'}
              />
            )}
          </div>

          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0A1628] tracking-tight"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-sky-700">
              {project.subtitle}
            </p>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {project.overview}
            </p>
          </div>

          {project.highlights.length > 0 && (
            <div className="pt-5 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-[#0A1628]">
                Key Capabilities
              </h3>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <span className="font-mono tabular-nums text-xs text-sky-700 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-5 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-[#0A1628]">
              Architecture &amp; Implementation
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {project.architectureNotes}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-[#0A1628]">
              Technology Stack
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              {project.technologies.map((tech, idx) => (
                <React.Fragment key={`${tech}-${idx}`}>
                  <span>{tech}</span>
                  {idx < project.technologies.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Clickable Project & Repository Links */}
          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <a
              href={primaryProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#060E1F] text-white hover:bg-[#0D2147] transition-colors"
            >
              <span>{hasLiveDemo ? 'View Project (Live)' : 'View Project on GitHub'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
