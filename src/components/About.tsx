import { motion } from 'framer-motion';
import { Award, Trophy, GraduationCap, Briefcase, FolderGit2, BadgeCheck } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';
import { PROJECTS } from '../data/projects';

export function About() {
  const stats = [
    { label: 'B.Tech CGPA', value: '9.5', icon: GraduationCap },
    { label: 'Internships', value: '2', icon: Briefcase },
    { label: 'Portfolio Projects', value: `${PROJECTS.length}`, icon: FolderGit2 },
    { label: 'Certifications', value: `${CERTIFICATIONS.length}`, icon: BadgeCheck },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Turning complex problems into clean, practical software.
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Bio */}
            <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed text-base sm:text-[17px]">
              {ABOUT_PARAGRAPHS.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Stats + Achievements */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <Icon className="w-5 h-5 text-blue-600 mb-2" />
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-slate-600 mt-0.5">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Key Achievements */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Key Highlights
                </h3>
                {ACHIEVEMENTS.map((ach, idx) => (
                  <div
                    key={ach.id}
                    className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex items-start gap-3.5"
                  >
                    <div className="p-2.5 rounded-xl bg-white border border-blue-200 text-blue-600 shrink-0">
                      {idx === 0 ? <Trophy className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900">{ach.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
