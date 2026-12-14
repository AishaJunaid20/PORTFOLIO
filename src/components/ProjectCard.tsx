import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Cpu,
  ExternalLink,
  Github,
  Music,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import type { ProjectItem, ProjectVisualTheme } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectVisualFrame: React.FC<{
  theme: ProjectVisualTheme;
  title: string;
  subtitle: string;
  liveHost?: string;
}> = ({ theme, title, subtitle, liveHost }) => {
  const Icon =
    theme === 'security'
      ? ShieldCheck
      : theme === 'agents'
      ? Bot
      : theme === 'robotics'
      ? Cpu
      : theme === 'directory'
      ? Briefcase
      : theme === 'rhythm'
      ? Waves
      : Music;

  return (
    <div className="relative w-full h-full bg-[#060E1F] text-white flex flex-col justify-between p-5 overflow-hidden select-none">
      {/* Subtle architectural coordinate lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 180"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        fill="none"
      >
        <path d="M0 45 H360 M0 135 H360 M90 0 V180 M270 0 V180" stroke="#38BDF8" strokeWidth="0.5" strokeOpacity="0.35" />
        <circle cx="270" cy="45" r="32" stroke="#38BDF8" strokeWidth="0.75" strokeOpacity="0.45" />
        <circle cx="270" cy="45" r="56" stroke="#0284C7" strokeWidth="0.6" strokeOpacity="0.3" />
      </svg>

      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 text-sky-300">
          <Icon className="w-4 h-4" />
        </span>
        {liveHost && (
          <span className="font-mono text-[11px] text-sky-300/90 truncate max-w-[190px]">
            {liveHost}
          </span>
        )}
      </div>

      <div className="relative mt-auto">
        <p className="font-display text-lg font-semibold text-white tracking-tight leading-snug">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-slate-300 truncate">{subtitle}</p>
      </div>
    </div>
  );
};

function extractHost(url: string): string {
  if (!url) return 'github.com';
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelectProject,
}) => {
  const [imageError, setImageError] = useState(false);

  const hasImage = Boolean(project.imageUrl && project.imageUrl.trim() !== '') && !imageError;
  const primaryProjectUrl = project.liveDemoUrl || project.githubUrl;
  const hasLiveDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim() !== '');
  const hostLabel = extractHost(primaryProjectUrl);

  return (
    <article
      onClick={() => onSelectProject(project)}
      className="group cursor-pointer rounded-xl border border-slate-200/90 bg-white overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/80"
    >
      {/* Visual Preview Header */}
      <div className="relative aspect-[16/9] w-full bg-[#060E1F] border-b border-slate-200/80 overflow-hidden">
        {hasImage ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectVisualFrame
            theme={project.visualTheme}
            title={project.title}
            subtitle={project.subtitle}
            liveHost={hostLabel}
          />
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-mono tabular-nums font-medium text-sky-700">
            {project.index}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{hasLiveDemo ? 'Live Deployment' : 'CLI / Source'}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0A1628] tracking-tight group-hover:text-sky-700 transition-colors">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        {/* Clean Unboxed Technology Tags */}
        <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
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

        {/* Clickable Action Links */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <a
              href={primaryProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#060E1F] text-white hover:bg-[#0D2147] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>View Project</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(project);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
