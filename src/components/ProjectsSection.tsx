import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Search,
  Layers,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
} from '../data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const featuredProjects = useMemo(
    () =>
      PROJECTS.filter((p) => p.featured).sort(
        (a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99)
      ),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        project.category === selectedCategory ||
        project.secondaryCategories?.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        project.name.toLowerCase().includes(q) ||
        project.shortTagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      'Full-Stack': 0,
      'AI/ML': 0,
      'Python & Backend': 0,
      Cybersecurity: 0,
      Other: 0,
    };

    for (const p of PROJECTS) {
      counts[p.category] += 1;
      p.secondaryCategories?.forEach((sec) => {
        counts[sec] += 1;
      });
    }
    return counts;
  }, []);

  const visibleCollection =
    showAllProjects || searchQuery.trim() !== '' || selectedCategory !== 'All'
      ? filteredProjects
      : filteredProjects.slice(0, 9);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* =======================================
            PART 1: FEATURED FLAGSHIP PROJECTS
        ======================================= */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Featured Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
                Flagship Projects
              </h2>
              <p className="text-slate-600 mt-2">
                Highlighted full-stack, AI/ML, and cloud applications with verified repositories and live deployments.
              </p>
            </div>
            <a
              href="#all-projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline shrink-0"
            >
              <Layers className="w-4 h-4" />
              Browse all {PROJECTS.length} projects below
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex flex-col rounded-2xl p-5 sm:p-6 bg-white border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md transition-all"
              >
                <div
                  onClick={() => onSelectProject(project)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectProject(project);
                  }}
                >
                  <ProjectPreview project={project} aspect="video" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    {project.category}
                  </span>
                  {project.flagshipBadge && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200">
                      {project.flagshipBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Key Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 rounded-lg text-[11px] text-slate-500">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-auto pt-5 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveStatus === 'live' && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Details
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* =======================================
            PART 2: COMPLETE PROJECT COLLECTION
        ======================================= */}
        <div id="all-projects" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                Complete Portfolio Archive
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
                All Meaningful GitHub Projects ({PROJECTS.length})
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                Verified projects from my GitHub profile across Full-Stack, AI/ML, Python, Cybersecurity, and Systems.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project or tech (e.g., Flask, Gemini)..."
                aria-label="Search projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Project Grid */}
          {visibleCollection.length === 0 ? (
            <div className="rounded-2xl p-10 text-center bg-slate-50 border border-slate-200">
              <p className="text-slate-600 text-sm">
                No projects matched &quot;{searchQuery}&quot;. Try clearing your search or switching categories.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCollection.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col rounded-2xl p-4 sm:p-5 bg-white border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md transition-all"
                >
                  <div
                    onClick={() => onSelectProject(project)}
                    className="cursor-pointer mb-4"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onSelectProject(project);
                    }}
                  >
                    <ProjectPreview project={project} aspect="video" />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-blue-700 border border-slate-200">
                      {project.category}
                    </span>
                    {project.liveStatus === 'live' && (
                      <span className="text-[11px] font-mono text-emerald-700 font-medium">
                        ● Live
                      </span>
                    )}
                    {project.statusNote && project.liveStatus !== 'live' && (
                      <span className="text-[11px] font-mono text-slate-500">
                        {project.statusNote}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] text-slate-500">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-4 mt-4 border-t border-slate-200 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                      {project.liveStatus === 'live' && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Demo
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Expand / Collapse Button */}
          {selectedCategory === 'All' && searchQuery.trim() === '' && filteredProjects.length > 9 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-slate-50 text-slate-800 border border-slate-300 hover:border-blue-600 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {showAllProjects ? (
                  <>
                    Show Fewer Projects <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show All {filteredProjects.length} Projects <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
