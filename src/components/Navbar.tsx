import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

export type PageView = 'home' | 'projects';

interface NavbarProps {
  currentView: PageView;
  activeSection: string;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

const NAV_ITEMS: { label: string; view: PageView; sectionId?: string }[] = [
  { label: 'Home', view: 'home', sectionId: 'home' },
  { label: 'About', view: 'home', sectionId: 'about' },
  { label: 'Skills', view: 'home', sectionId: 'skills' },
  { label: 'Education', view: 'home', sectionId: 'education' },
  { label: 'Projects', view: 'projects' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  activeSection,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  const isActive = (item: { view: PageView; sectionId?: string }) => {
    if (item.view === 'projects') {
      return currentView === 'projects';
    }
    return currentView === 'home' && activeSection === item.sectionId;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060E1F]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-300 font-display font-semibold text-sm tracking-tight group-hover:bg-sky-500/25 transition-colors duration-200">
            {HERO_DATA.monogram}
          </span>
          <span className="font-display font-semibold text-base text-white tracking-tight">
            {HERO_DATA.name}
          </span>
        </button>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view, item.sectionId)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                  active
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-sky-400 transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold bg-sky-500 text-[#051126] hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#060E1F] px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.view, item.sectionId)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'contact')}
              className="mt-2 w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-sky-500 text-[#051126] hover:bg-sky-400 transition-colors"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
