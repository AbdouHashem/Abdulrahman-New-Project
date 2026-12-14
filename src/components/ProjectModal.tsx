import { ArrowUpRight, Layers, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDeleteProject?: (id: string) => void;
}

export function ProjectModal({ project, onClose, onDeleteProject }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0D1112] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0D1112]/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3 text-sm text-[#95A4A5]">
            <span className="font-mono-tabular font-semibold text-[#6FB7BE]">
              {project.indexNumber}
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="truncate">{project.clientOrContext}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#CBD5D6] transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E9BA4]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="case-study-title"
                className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#95A4A5]">
                <span>{project.role}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono-tabular">{project.year}</span>
                {project.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1A4D52] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#24676E] whitespace-nowrap shrink-0"
              >
                <span>Open Project Link</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Showcase Image */}
          <div className="teal-card-glow mt-6 overflow-hidden rounded-xl border border-white/10">
            <div className="aspect-[16/10] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <Layers className="h-8 w-8 text-[#6FB7BE]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">{project.title}</p>
                </div>
              )}
            </div>
          </div>

          {/* Overview */}
          <p className="mt-7 text-base leading-[1.7] text-[#C5D1D2]">{project.summary}</p>

          {/* Structured Case Study Sections */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 md:grid-cols-3">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#6FB7BE]">The Challenge</h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#A8B5B6]">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#6FB7BE]">
                Analytical Approach
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#A8B5B6]">{project.approach}</p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#6FB7BE]">
                Outcome &amp; Impact
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#A8B5B6]">{project.outcome}</p>
            </div>
          </div>

          {/* Deliverables & Actions */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#95A4A5]">
              <span className="font-medium text-white">Deliverables:</span>
              {project.deliverables.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {project.isUserAdded && onDeleteProject && (
              <button
                type="button"
                onClick={() => {
                  onDeleteProject(project.id);
                  onClose();
                }}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-red-400/25 bg-red-500/10 px-3.5 py-1.5 text-xs font-medium text-red-200 transition-colors hover:bg-red-500/20 whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove Project</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
