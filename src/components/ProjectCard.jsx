import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectCard({ project, onSelect }) {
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
    <article className="group flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-md hover:shadow-xl hover:border-slate-700 transition-all duration-300 overflow-hidden">
      {/* Top Accent Line matching project brand color */}
      <div
        className="h-1 w-full transition-all duration-300 group-hover:h-1.5"
        style={{ backgroundColor: project.accentColor || '#6366f1' }}
      />

      {/* Top Image Preview */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-950 border-b border-slate-800 flex items-center justify-center p-2">
        <img
          src={getProjectImage(project)}
          alt={project.title}
          className={`w-full h-full rounded-lg transition-transform duration-300 group-hover:scale-[1.02] ${
            project.id === 'apna-beu'
              ? 'object-contain p-4 max-h-48'
              : 'object-cover object-top'
          }`}
          loading="lazy"
        />

        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-full bg-slate-950/90 text-indigo-300 border border-indigo-500/30 backdrop-blur-xs">
            {project.category}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-slate-950/90 text-emerald-300 border border-emerald-500/30 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {project.status}
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-indigo-400 font-mono line-clamp-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Key Highlights with colorful accents */}
          <div className="space-y-1.5 pt-1">
            {project.features.slice(0, 3).map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: project.accentColor || '#6366f1' }}
                />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-800 text-slate-200 border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-1.5 py-0.5 text-[10px] font-mono rounded-md bg-slate-800 text-slate-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Card Actions */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={() => onSelect(project)}
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors py-1 cursor-pointer"
          >
            <span>Explore Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="GitHub Repository"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-indigo-400 hover:text-white hover:bg-indigo-600 transition-colors"
              title="Live Demo"
              aria-label={`View live demo of ${project.title}`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
