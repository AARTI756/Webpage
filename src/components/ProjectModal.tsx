import { useEffect, useState } from 'react';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && project.screenshots.length > 1) {
        setActiveIndex((prev) => (prev + 1) % project.screenshots.length);
      } else if (e.key === 'ArrowLeft' && project.screenshots.length > 1) {
        setActiveIndex(
          (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, lightboxOpen, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots;
  const currentShot = screenshots[activeIndex];

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                {project.category}
              </span>
              {project.flagshipBadge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200">
                  {project.flagshipBadge}
                </span>
              )}
            </div>

            <h3 id="project-modal-title" className="font-display text-2xl font-bold text-slate-900">
              {project.name}
            </h3>
            <p className="text-sm font-medium text-slate-500 mt-1">{project.shortTagline}</p>
          </div>

          {/* Screenshot Gallery (only rendered when genuine screenshots exist) */}
          {screenshots.length > 0 && currentShot && (
            <div className="mt-5 space-y-3">
              <div className="relative aspect-video w-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden group">
                <img
                  src={currentShot.src}
                  alt={currentShot.caption || project.name}
                  className="w-full h-full object-contain bg-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge screenshot"
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/95 text-slate-800 border border-slate-200 shadow-xs hover:bg-white cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                  Enlarge
                </button>

                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + screenshots.length) % screenshots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 text-slate-800 border border-slate-200 shadow-xs hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % screenshots.length)}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 text-slate-800 border border-slate-200 shadow-xs hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                <span>{currentShot.caption}</span>
                {screenshots.length > 1 && (
                  <span className="font-mono text-slate-500 shrink-0">
                    {activeIndex + 1} / {screenshots.length}
                  </span>
                )}
              </div>

              {screenshots.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`shrink-0 w-24 aspect-video rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'border-blue-600 ring-2 ring-blue-100'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Overview & Problem Solved */}
          <div className="mt-5 space-y-4">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.description}
            </p>

            <div className="rounded-xl p-4 bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Problem Solved
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">{project.problemSolved}</p>
            </div>

            {project.myRole && (
              <div className="rounded-xl p-4 bg-blue-50/60 border border-blue-200/80">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1">
                  My Role &amp; Contribution
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">{project.myRole}</p>
              </div>
            )}
          </div>

          {/* Key Features */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Main Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>

            {project.liveStatus === 'live' && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxOpen && currentShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged screenshot lightbox"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/85"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="max-w-6xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentShot.src}
              alt={currentShot.caption}
              className="max-h-[82vh] w-auto rounded-xl shadow-2xl border border-white/15 bg-white"
            />
            <p className="text-sm text-slate-200 text-center">{currentShot.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
