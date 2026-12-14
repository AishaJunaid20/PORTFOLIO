/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExplorationSection } from './components/ExplorationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type PageView } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectsPreviewSection } from './components/ProjectsPreviewSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';

const HOME_SECTIONS = ['home', 'about', 'skills', 'education', 'exploration', 'contact'];

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>(() =>
    window.location.hash === '#projects' ? 'projects' : 'home'
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const navigateTo = (view: PageView, sectionId?: string) => {
    setCurrentView(view);

    if (view === 'projects') {
      window.history.replaceState(null, '', '#projects');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = sectionId || 'home';
    setActiveSection(targetId);
    window.history.replaceState(null, '', `#${targetId}`);

    requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  };

  useEffect(() => {
    document.title =
      currentView === 'projects'
        ? 'Projects — Aisha Junaid | AI Engineer & Python Developer'
        : 'Aisha Junaid — AI Engineer | Python Developer | Agentic AI Enthusiast';
  }, [currentView]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'projects') {
        setCurrentView('projects');
      } else {
        setCurrentView('home');
        if (HOME_SECTIONS.includes(hash)) {
          setActiveSection(hash);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentView !== 'home') return;

    const observers: IntersectionObserver[] = [];
    HOME_SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        currentView={currentView}
        activeSection={activeSection}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {currentView === 'projects' ? (
          <ProjectsPage
            onBackHome={() => navigateTo('home', 'home')}
            onGoContact={() => navigateTo('home', 'contact')}
            onSelectProject={setSelectedProject}
          />
        ) : (
          <>
            <HeroSection
              onExploreProjects={() => navigateTo('projects')}
              onConnect={() => navigateTo('home', 'contact')}
            />
            <AboutSection />
            <SkillsSection />
            <EducationSection />
            <ExplorationSection onOpenProjects={() => navigateTo('projects')} />
            <ProjectsPreviewSection
              onOpenProjectsPage={() => navigateTo('projects')}
              onSelectProject={setSelectedProject}
            />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
