import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  const getProjectImage = (proj) => {
    if (proj.image) return proj.image;
    switch (proj.id) {
      case 'netspeedpro': return '/assets/projects/netspeedpro.png';
      case 'mompdf': return '/assets/projects/mompdf.png';
      case 'apna-beu': return '/assets/projects/apnabeu.png';
      case 'zarquin-lifestyle': return '/assets/projects/zarquin.png';
      case 'learn-ajmat': return '/assets/projects/learnajmat.png';
      default: return '/assets/projects/netspeedpro.png';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-10 text-slate-900 dark:text-slate-100 flex flex-col">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${project.badgeColor || 'border-indigo-500/20 text-indigo-400'}`}>
              {project.category}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              ● {project.status}
            </span>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Close dialog (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Project Preview Image / Visual */}
          {project.id === 'apna-beu' ? (
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 p-5 shadow-inner">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center justify-center">
                {/* Official Logo */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-900/80 rounded-2xl border border-slate-800 shadow-lg">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center p-2">
                    <img
                      src="/assets/projects/apnabeu.png"
                      alt="Apna BEU Official Logo"
                      className="max-h-full max-w-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-3 text-xs font-mono text-indigo-400 font-semibold tracking-wide">
                    Official App Icon &amp; Logo
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5">
                    Bihar Engineering University Companion
                  </span>
                </div>
                {/* Mobile App Interface */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-900/80 rounded-2xl border border-slate-800 shadow-lg">
                  <img
                    src="/assets/projects/apnabeu_app.png"
                    alt="Apna BEU Mobile Dashboard"
                    className="max-h-56 sm:max-h-64 w-auto object-contain rounded-xl shadow-xl hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="mt-3 text-xs font-mono text-indigo-400 font-semibold tracking-wide">
                    Live Mobile App Dashboard
                  </span>
                  <span className="text-[11px] text-emerald-400 font-medium mt-0.5">
                    10,000+ Active Student Downloads
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex items-center justify-center p-3 shadow-inner">
              <img
                src={getProjectImage(project)}
                alt={project.title}
                className="w-full h-56 sm:h-80 object-cover object-top rounded-lg"
                loading="lazy"
              />
            </div>
          )}

          {/* Title & Tagline */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-base text-indigo-600 dark:text-indigo-400 font-medium">
              {project.tagline}
            </p>
          </div>

          {/* Full Description */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
              Overview &amp; Purpose
            </h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Target Users or Brand Highlights if present */}
          {project.targetUsers && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-xs sm:text-sm text-amber-800 dark:text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-amber-500" />
              <span><strong>Target Audience:</strong> {project.targetUsers}</span>
            </div>
          )}

          {project.brandTagline && (
            <div className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 text-xs sm:text-sm text-purple-800 dark:text-purple-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-purple-500" />
              <span><strong>Brand Philosophy:</strong> {project.brandTagline}</span>
            </div>
          )}

          {/* Key Features Checklist */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
              Key Features &amp; Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
              Technologies &amp; Architecture
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-slate-50 dark:bg-slate-900 px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Code</span>
            </a>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-95 transition-all shadow-md shadow-indigo-500/25"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Preview</span>
            </a>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
