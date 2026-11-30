import React, { useEffect, useRef } from 'react';
import { X, Printer, ExternalLink, GraduationCap, Code2, Briefcase, Mail, MapPin, Sparkles, Award } from 'lucide-react';
import { personalInfo, workExperience } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const resumePrintRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-mono font-bold flex items-center justify-center text-sm shadow-md shadow-indigo-500/20">
              CV
            </div>
            <div>
              <h2 id="resume-modal-title" className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {personalInfo.name} — Curriculum Vitae
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Interactive Viewer • Academic & Experience Records
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 border border-indigo-200/60 dark:border-indigo-800/60 transition-colors cursor-pointer"
              title="Print or Save CV as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Close dialog (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Executive Resume Sheet */}
        <div ref={resumePrintRef} id="resume-printable-area" className="p-6 sm:p-10 space-y-7 text-slate-800 dark:text-slate-200 print:text-black print:p-0">
          {/* 1. Header & Identity */}
          <div className="border-b-2 border-slate-900 dark:border-slate-700 pb-5 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  MD RAHMAT ANSARI
                </h1>
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                  B.Tech Computer Science &amp; Engineering Student | Developer | Entrepreneur
                </p>
              </div>

              {/* Verified Profile Photo thumbnail */}
              <img
                src="/assets/profile.jpg"
                alt="Md Rahmat Ansari"
                className="w-16 h-16 rounded-xl object-cover object-top border-2 border-indigo-500 shadow-sm shrink-0"
              />
            </div>

            {/* Contact Coordinates */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-1 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-500" /> Bihar, India
              </span>
              <a href="mailto:rahmatansari.cse@gmail.com" className="flex items-center gap-1 hover:text-indigo-500">
                <Mail className="w-3.5 h-3.5 text-indigo-500" /> rahmatansari.cse@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/mdrahmat/" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-indigo-500">
                <ExternalLink className="w-3.5 h-3.5 text-indigo-500" /> linkedin.com/in/mdrahmat/
              </a>
              <a href="https://github.com/mdrahmatansari" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-indigo-500">
                <ExternalLink className="w-3.5 h-3.5 text-indigo-500" /> github.com/mdrahmatansari
              </a>
            </div>
          </div>

          {/* 2. Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Sparkles className="w-4 h-4" />
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
              {personalInfo.professionalSummary}
            </p>
          </div>

          {/* 3. Work Experience (All 5 Roles) */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Briefcase className="w-4 h-4" />
              Work Experience
            </h2>

            <div className="space-y-4">
              {workExperience.map((exp, idx) => (
                <div key={idx} className="space-y-1 text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-slate-900 dark:text-white">
                      <span>{exp.role}</span>
                      <span className="text-slate-400 font-normal"> — </span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{exp.organization}</span>
                      <span className="text-xs font-mono text-slate-500 font-normal"> ({exp.employmentType})</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500 shrink-0">
                      {exp.period} · {exp.duration}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 font-mono">
                    {exp.location} · {exp.workMode}
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pt-1">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Education */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>

            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Bachelor of Technology — Computer Science &amp; Engineering
                </h3>
                <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  2024 — 2028 (Undergraduate)
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Shershah Engineering College, Sasaram • Affiliated with Bihar Engineering University (BEU), Bihar
              </p>
            </div>
          </div>

          {/* 5. Key Digital Products & Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Code2 className="w-4 h-4" />
              Selected Projects
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {/* MomPDF */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">MomPDF — Online PDF Tools</span>
                  <a href="https://mompdf.rahmatansari4171.workers.dev/" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">Live</a>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  Online document transformation suite with compression, split, conversion, OCR, security, and AI PDF Summarizer.
                </p>
                <p className="text-[10px] font-mono text-slate-500">Tech: React, Node.js, Cloudflare, PDF APIs</p>
              </div>

              {/* NetSpeedPro */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">NetSpeedPro — Internet Speed Test</span>
                  <a href="https://netspeedpro.rahmatansari4171.workers.dev/" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">Live</a>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  Real-time network bandwidth telemetry measuring download, upload, ping, jitter, and connection stability.
                </p>
                <p className="text-[10px] font-mono text-slate-500">Tech: React, Vite, JavaScript, Cloudflare Workers</p>
              </div>

              {/* ZARQUIN */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">ZARQUIN® — Lifestyle Shopping</span>
                  <a href="https://zarquin.pages.dev/" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">Live</a>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  College-focused apparel platform with product catalog, cart flows, authentication, and admin dashboard concept.
                </p>
                <p className="text-[10px] font-mono text-slate-500">Tech: HTML, CSS, JavaScript, Cloudflare Pages</p>
              </div>

              {/* Learn Ajmat */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">Learn Ajmat — Language Platform</span>
                  <a href="https://learnajmat.netlify.app/learn-ajmat/index.html" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">Live</a>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  Foreign-language learning portal featuring German, French, Spanish, Japanese JLPT, and IELTS prep tracks.
                </p>
                <p className="text-[10px] font-mono text-slate-500">Tech: HTML, CSS, JavaScript, Netlify</p>
              </div>
            </div>
          </div>

          {/* 6. Technical & Soft Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-1">
              <Award className="w-4 h-4" />
              Technical &amp; Interpersonal Skills
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1.5">
                <div>
                  <strong className="text-slate-900 dark:text-white">Programming:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-mono">C, C++, Java, Python, JavaScript, Dart</span>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">Web &amp; Frontend:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-mono">HTML5, CSS3, JavaScript, React.js, Vite, Responsive Design</span>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">Backend &amp; Database:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-mono">Node.js, Firebase, SQLite, REST APIs</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div>
                  <strong className="text-slate-900 dark:text-white">Tools &amp; Cloud:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-mono">Git, GitHub, Cloudflare, Netlify, VS Code, Android Studio</span>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">Applied Technical Skills:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300 font-mono">User Acceptance Testing (UAT), Software Testing, AI Integration, PDF Processing</span>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white">Soft Skills:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300">Problem Solving, Leadership, Team Collaboration, Adaptability</span>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Career Objective & Declaration */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <div>
              <strong className="text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block mb-0.5">Career Objective:</strong>
              <p className="leading-relaxed">{personalInfo.careerObjective}</p>
            </div>

            <div className="pt-2 text-[11px] italic">
              “{personalInfo.declaration}”
            </div>
            <div className="text-right font-bold text-slate-900 dark:text-white">
              — Md Rahmat Ansari
            </div>
          </div>
        </div>

        {/* Footer (hidden in print) */}
        <div className="sticky bottom-0 bg-slate-50 dark:bg-slate-900 px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between print:hidden">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Interactive Curriculum Vitae • Verified Records
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              type="button"
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <span>Close View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
