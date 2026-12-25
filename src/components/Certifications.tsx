import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Certifications
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Credentials &amp; Training
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl p-5 bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="p-2 rounded-xl bg-white border border-slate-200 text-violet-600">
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white border border-slate-200 text-slate-700">
                      {cert.year}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 mt-1.5">{cert.issuer}</p>
                </div>

                {cert.credentialNote && (
                  <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-200">
                    {cert.credentialNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
