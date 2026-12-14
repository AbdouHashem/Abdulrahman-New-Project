/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutCareerSection } from './components/AboutCareerSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ShareProjectModal } from './components/ShareProjectModal';
import { INITIAL_PROJECTS, ProjectItem } from './data/portfolioData';

const STORAGE_KEY = 'hashem_portfolio_custom_projects_v1';

export default function App() {
  const [customProjects, setCustomProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customProjects));
    } catch {
      // Ignore storage quota errors
    }
  }, [customProjects]);

  const allProjects: ProjectItem[] = [...INITIAL_PROJECTS, ...customProjects].map(
    (project, index) => ({
      ...project,
      indexNumber: String(index + 1).padStart(2, '0'),
    })
  );

  const nextIndex = String(allProjects.length + 1).padStart(2, '0');

  const handleAddProject = (project: ProjectItem) => {
    setCustomProjects((prev) => [...prev, project]);
  };

  const handleDeleteProject = (id: string) => {
    setCustomProjects((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-architectural-grid min-h-screen text-[#F1F5F5]">
      <Navbar />

      <main>
        <HeroSection />
        <ProjectsSection
          projects={allProjects}
          onSelectProject={setSelectedProject}
          onOpenShareModal={() => setShareModalOpen(true)}
        />
        <AboutCareerSection />
      </main>

      <ContactFooter />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDeleteProject={handleDeleteProject}
      />

      <ShareProjectModal
        isOpen={shareModalOpen}
        nextIndex={nextIndex}
        onClose={() => setShareModalOpen(false)}
        onAddProject={handleAddProject}
      />
    </div>
  );
}
