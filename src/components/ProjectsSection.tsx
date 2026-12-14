import { ArrowUpRight, Layers, Plus } from 'lucide-react';
import { useState } from 'react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onOpenShareModal: () => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web & B2B', 'Product Design', 'AI & Teaching'];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col">
      {/* Visual Card Frame matching reference style */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open case study for ${project.title}`}
        className="teal-card-glow relative w-full overflow-hidden rounded-2xl border border-white/10 text-left transition-colors duration-200 hover:border-[#2C7279]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
      >
        {/* Top-left Editorial Index */}
        <span className="font-mono-tabular pointer-events-none absolute top-5 left-5 z-20 text-sm font-semibold tracking-tight text-white/90">
          {project.indexNumber}
        </span>

        {/* Aspect 4:3 Media Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {!imgFailed ? (
            <img
              src={project.imageSrc}
              alt={`${project.title} showcase mockup`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#6FB7BE]">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-semibold text-white">{project.title}</p>
              <p className="text-xs text-[#95A4A5]">{project.clientOrContext}</p>
            </div>
          )}
        </div>
      </button>

      {/* Card Footer: Title + Circular Teal Arrow Button + Unboxed Metadata */}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4] rounded-sm"
          >
            <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-[#9CE0E6] sm:text-2xl">
              {project.title}
            </h3>
          </button>

          {/* Zero-Pill Unboxed Metadata */}
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#95A4A5]">
            <span>{project.year}</span>
            {project.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{tag}</span>
              </span>
            ))}
            {project.liveUrl && (
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#7FC9D0] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4] rounded-sm"
                >
                  Live App
                </a>
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View ${project.title} details`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17363A] text-[#92D6DC] transition-all duration-150 hover:bg-[#225157] hover:text-white group-hover:bg-[#225157] group-hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
        >
          <ArrowUpRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}

export function ProjectsSection({
  projects,
  onSelectProject,
  onOpenShareModal,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-t border-white/8 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Header + Interactive Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#6FB7BE]">Selected Work</p>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Projects &amp; Product Case Studies
            </h2>
            <p className="mt-3 max-w-[54ch] text-base text-[#9AA8A9]">
              A curated selection of websites, B2B platforms, analytical interfaces, and AI-assisted
              product builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0E1213] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4] ${
                      isActive
                        ? 'bg-[#1A4D52] text-white'
                        : 'text-[#95A4A5] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Share a Project Action */}
            <button
              type="button"
              onClick={onOpenShareModal}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#2B7A82]/50 bg-[#122628] px-4 py-2 text-xs font-semibold text-[#AEE4E9] transition-colors duration-150 hover:border-[#3E9BA4] hover:bg-[#19383B] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Share a Project</span>
            </button>
          </div>
        </div>

        {/* 2-Column Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0D1112] p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects in this category yet
            </p>
            <p className="mt-2 text-sm text-[#95A4A5]">
              Switch filters or share a new project to showcase it here.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#1A4D52] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#23646B]"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
