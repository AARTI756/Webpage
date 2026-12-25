import { motion } from 'framer-motion';
import { Briefcase, Calendar, Trophy, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Experience
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Internship Experience
            </h2>
            <p className="text-slate-600 mt-2">
              Hands-on software engineering, AI/ML integration, and full-stack product contributions.
            </p>
          </div>

          <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px before:bg-slate-300">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="relative md:pl-16"
              >
                {/* Timeline Node */}
                <div className="hidden md:flex absolute left-2 top-6 w-8 h-8 rounded-full bg-white border-2 border-blue-600 items-center justify-center shadow-xs">
                  <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                </div>

                <div className="rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                          {exp.role}
                        </h3>
                        <span className="text-slate-400">&bull;</span>
                        <span className="text-base sm:text-lg font-semibold text-blue-600">
                          {exp.company}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-violet-600" />
                          {exp.period}
                        </span>
                        {exp.duration && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {exp.duration}
                          </span>
                        )}
                      </div>
                    </div>

                    {exp.highlightBadge && (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        {exp.highlightBadge}
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-slate-700 leading-relaxed">{exp.summary}</p>

                  <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
