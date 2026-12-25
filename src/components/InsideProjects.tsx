import { motion } from 'framer-motion';
import { Images } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';

interface InsideProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function InsideProjects({ onSelectProject }: InsideProjectsProps) {
  const showcaseItems = PROJECTS.filter((p) => p.screenshots.length > 0).map((p) => ({
    project: p,
    screenshot: p.screenshots[0],
  }));

  if (showcaseItems.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
                <Images className="w-3.5 h-3.5" />
                Visual Walkthrough
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
                Inside My Projects
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Actual application screens, dashboards, and outputs from my repositories and live deployments. Click any screen to inspect the full project details and gallery.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {showcaseItems.slice(0, 6).map(({ project, screenshot }) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left rounded-2xl bg-white border border-slate-200 hover:border-blue-300 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                  <img
                    src={screenshot.src}
                    alt={screenshot.caption || project.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-blue-600 truncate">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{screenshot.caption}</p>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                    {project.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
