import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center pt-28 pb-16 bg-slate-50 bg-grid-pattern border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability + Location */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {PERSONAL_INFO.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-slate-200">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Headings */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-600">
                {PERSONAL_INFO.title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Hi, I&apos;m <span className="text-blue-600">Aarti Sakpal</span>.
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-slate-700 max-w-2xl">
                {PERSONAL_INFO.heroSubheading}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {PERSONAL_INFO.heroSupporting}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aarti_Sakpal_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-white text-slate-800 border border-slate-300 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                <Download className="w-4 h-4 text-blue-600" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-200/60 transition-colors"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                Connect
              </span>
              <div className="h-px w-8 bg-slate-300" />
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-violet-600 hover:border-violet-300 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual: Clean Developer Card & Profile Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-sm">
              {/* Top Profile Frame with Initials Avatar */}
              <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shrink-0 text-white font-display font-bold text-xl shadow-xs">
                  {PERSONAL_INFO.shortLogo}
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg text-slate-900">Aarti Sakpal</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    B.Tech Computer Engineering &bull; CGPA 9.5
                  </p>
                  <p className="text-xs font-mono text-blue-600 mt-1">
                    VIT Mumbai &bull; 2023–2027
                  </p>
                </div>
              </div>

              {/* Clean Code Summary */}
              <div className="mt-5 rounded-xl bg-slate-50 text-slate-800 p-4 font-mono text-xs leading-relaxed border border-slate-200 overflow-x-auto">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="ml-2 text-[11px] text-slate-500">engineer_profile.ts</span>
                </div>
                <p>
                  <span className="text-violet-700 font-semibold">const</span>{' '}
                  <span className="text-blue-700 font-semibold">developer</span> = {'{'}
                </p>
                <p className="pl-4">
                  <span className="text-slate-500">focus:</span>{' '}
                  <span className="text-emerald-700">&quot;Full-Stack, Python &amp; AI/ML&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-500">internships:</span>{' '}
                  <span className="text-blue-700">[&quot;Infosys Springboard&quot;, &quot;UptoSkills&quot;]</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-500">recognition:</span>{' '}
                  <span className="text-emerald-700">&quot;Intern of the Month (Apr 2026)&quot;</span>,
                </p>
                <p>{'}'};</p>
              </div>

              {/* Domain Pillars */}
              <div className="grid grid-cols-3 gap-2.5 mt-5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <Code2 className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-800">Full-Stack</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <Cpu className="w-4 h-4 text-violet-600 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-800">AI / ML</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <ShieldCheck className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-800">Security</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
