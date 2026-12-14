import { ImagePlus, X } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ShareProjectModalProps {
  isOpen: boolean;
  nextIndex: string;
  onClose: () => void;
  onAddProject: (project: ProjectItem) => void;
}

const PROJECT_CATEGORIES: Exclude<ProjectCategory, 'All'>[] = [
  'Web & B2B',
  'Product Design',
  'AI & Teaching',
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const maxWidth = 1280;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ShareProjectModal({
  isOpen,
  nextIndex,
  onClose,
  onAddProject,
}: ShareProjectModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'All'>>('Product Design');
  const [tagsInput, setTagsInput] = useState('Product Design, UX Architecture, Web');
  const [year, setYear] = useState('2026');
  const [role, setRole] = useState('Product Designer & Builder');
  const [clientOrContext, setClientOrContext] = useState('');
  const [summary, setSummary] = useState('');
  const [challenge, setChallenge] = useState('');
  const [approach, setApproach] = useState('');
  const [outcome, setOutcome] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string>(
    '/src/assets/images/project_ai_builder_1797268004478.jpg'
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await compressImageFile(file);
      setImagePreview(dataUrl);
    } catch {
      setUploadError('Unable to process that image. Please try a PNG or JPG file.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setUploadError('Please enter a project title and brief summary.');
      return;
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 4);

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}`,
      indexNumber: nextIndex,
      title: title.trim(),
      category,
      tags: parsedTags.length > 0 ? parsedTags : [category],
      year: year.trim() || '2026',
      role: role.trim() || 'Product Designer',
      clientOrContext: clientOrContext.trim() || 'Personal / Client Project',
      summary: summary.trim(),
      challenge:
        challenge.trim() ||
        'Identified core user friction and structural bottlenecks across the workflow.',
      approach:
        approach.trim() ||
        'Applied analytical problem decomposition, clear information hierarchy, and rapid prototyping.',
      outcome:
        outcome.trim() ||
        'Shipped an intuitive digital experience bridging user clarity and product goals.',
      deliverables: parsedTags.length > 0 ? parsedTags : ['Product Design', 'Prototype'],
      imageSrc: imagePreview,
      liveUrl: liveUrl.trim() || undefined,
      isUserAdded: true,
    };

    onAddProject(newProject);
    setTitle('');
    setClientOrContext('');
    setSummary('');
    setChallenge('');
    setApproach('');
    setOutcome('');
    setLiveUrl('');
    setUploadError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0D1112] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0D1112]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2 id="share-project-title" className="font-display text-lg font-bold text-white">
              Share a Project
            </h2>
            <p className="text-xs text-[#95A4A5]">
              Add your own work to the portfolio grid (saved locally in this browser).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share project dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#CBD5D6] transition-colors hover:bg-white/12 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Image Upload */}
          <div>
            <label className="block text-xs font-medium text-[#CBD5D6]">
              Project Visual / Mockup
            </label>
            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="teal-card-glow aspect-[4/3] w-40 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <img
                  src={imagePreview}
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10">
                  <ImagePlus className="h-4 w-4 text-[#6FB7BE]" aria-hidden="true" />
                  <span>Upload Screenshot or Mockup</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
                <p className="mt-2 text-xs text-[#889899]">
                  PNG, JPG, or WebP. Automatically sized for crisp display.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-title" className="block text-xs font-medium text-[#CBD5D6]">
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. FinTrack Mobile Onboarding"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-category" className="block text-xs font-medium text-[#CBD5D6]">
                Category
              </label>
              <select
                id="proj-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                }
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white focus:border-[#3E9BA4] focus:outline-none"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="proj-tags" className="block text-xs font-medium text-[#CBD5D6]">
                Focus Areas (comma-separated)
              </label>
              <input
                id="proj-tags"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Website, Information architecture, B2B"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="proj-year" className="block text-xs font-medium text-[#CBD5D6]">
                Year
              </label>
              <input
                id="proj-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-role" className="block text-xs font-medium text-[#CBD5D6]">
                Your Role
              </label>
              <input
                id="proj-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="proj-client" className="block text-xs font-medium text-[#CBD5D6]">
                Client or Context
              </label>
              <input
                id="proj-client"
                type="text"
                value={clientOrContext}
                onChange={(e) => setClientOrContext(e.target.value)}
                placeholder="e.g. SaaS Platform / AI Experiment"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-summary" className="block text-xs font-medium text-[#CBD5D6]">
              Project Summary *
            </label>
            <textarea
              id="proj-summary"
              rows={3}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe the problem you solved and what you designed or built..."
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-challenge" className="block text-xs font-medium text-[#CBD5D6]">
                Key Challenge (optional)
              </label>
              <textarea
                id="proj-challenge"
                rows={2}
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                placeholder="What complexity did users or stakeholders face?"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="proj-outcome" className="block text-xs font-medium text-[#CBD5D6]">
                Outcome &amp; Impact (optional)
              </label>
              <textarea
                id="proj-outcome"
                rows={2}
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="What shipped and what changed?"
                className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-url" className="block text-xs font-medium text-[#CBD5D6]">
              Live Link or Prototype URL (optional)
            </label>
            <input
              id="proj-url"
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0A0D0E] px-3.5 py-2.5 text-sm text-white placeholder-[#627172] focus:border-[#3E9BA4] focus:outline-none"
            />
          </div>

          {uploadError && (
            <p role="alert" className="text-xs font-medium text-red-300">
              {uploadError}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-white/12 px-4 py-2 text-xs font-medium text-[#CBD5D6] transition-colors hover:bg-white/5 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-lg bg-[#1A4D52] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#24676E]"
            >
              Add to Portfolio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
