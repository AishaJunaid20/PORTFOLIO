import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_DATA, FOOTER_DATA } from '../data/portfolioData';
import type { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050B18] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold text-white tracking-tight">
              {FOOTER_DATA.name}
            </p>
            <p className="mt-1 text-sm font-medium text-sky-400">
              {FOOTER_DATA.title}
            </p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {FOOTER_DATA.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'home')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'skills')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'education')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Education
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <div className="mt-4 flex items-center gap-3">
              {CONTACT_DATA.emailHref ? (
                <a
                  href={CONTACT_DATA.emailHref}
                  aria-label="Email"
                  title={CONTACT_DATA.emailLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Mail className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  aria-label="Email"
                  title={CONTACT_DATA.emailLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Mail className="w-4 h-4" />
                </button>
              )}

              {CONTACT_DATA.linkedinHref ? (
                <a
                  href={CONTACT_DATA.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title={CONTACT_DATA.linkedinLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  aria-label="LinkedIn"
                  title={CONTACT_DATA.linkedinLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              )}

              {CONTACT_DATA.githubHref ? (
                <a
                  href={CONTACT_DATA.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title={CONTACT_DATA.githubLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Github className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  aria-label="GitHub"
                  title={CONTACT_DATA.githubLabel}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Github className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{FOOTER_DATA.copyright}</p>
          <p>Designed for clarity, maintainability, and future growth.</p>
        </div>
      </div>
    </footer>
  );
};
