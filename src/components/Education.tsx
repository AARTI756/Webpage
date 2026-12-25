import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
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
              Education
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Academic Background
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl p-6 bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Award className="w-3.5 h-3.5" />
                      {edu.score}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-sm font-medium text-blue-600 mt-1">{edu.institution}</p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">{edu.details}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-1.5 text-xs font-mono text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-violet-600" />
                  {edu.period}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
