import React from 'react';
import { GitCommit, GitBranch, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { socialLinks, projects } from '../data/portfolioData';

export default function GithubActivity() {
  const githubLink = socialLinks.find((l) => l.id === 'github')?.url || 'https://github.com/mdrahmatansari';

  // Realistic mock contributions heatmap (past 16 weeks)
  const weeks = Array.from({ length: 16 }, (_, weekIndex) => {
    return Array.from({ length: 7 }, (_, dayIndex) => {
      // Deterministic activity levels (0 to 3) for clean aesthetics
      const seed = (weekIndex * 7 + dayIndex * 13) % 19;
      if (seed > 13) return 3;
      if (seed > 8) return 2;
      if (seed > 4) return 1;
      return 0;
    });
  });

  const getHeatmapColor = (level) => {
    switch (level) {
      case 3: return 'bg-emerald-400 dark:bg-emerald-400';
      case 2: return 'bg-emerald-500/80 dark:bg-emerald-500/70';
      case 1: return 'bg-emerald-600/40 dark:bg-emerald-600/40';
      default: return 'bg-slate-200 dark:bg-slate-800';
    }
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Terminal className="w-3.5 h-3.5" />
                <span>// Developer Workspace</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                Code. Build. Repeat.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl">
                Continuous codebase exploration, iterative commits, and consistent hands-on implementation.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 transition-colors shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 shadow-md shadow-indigo-500/25 transition-all"
              >
                <span>View Projects</span>
              </a>
            </div>
          </div>

          {/* GitHub Activity Matrix Simulation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
                <GitCommit className="w-4 h-4 text-emerald-500" />
                Engineering Contribution Velocity (Recent Cycles)
              </span>
              <span className="hidden sm:inline-block">Consistent Daily Commits &amp; Prototyping</span>
            </div>

            {/* Grid of contribution squares */}
            <div className="overflow-x-auto pb-2 scrollbar-none">
              <div className="flex gap-1.5 min-w-[500px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((level, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-3.5 h-3.5 rounded-sm ${getHeatmapColor(level)} transition-transform hover:scale-125 cursor-pointer`}
                        title={`Cycle commit frequency`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>Past Quarters</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-200 dark:bg-slate-800" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600/40" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/80" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Featured Repositories List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {projects.slice(0, 3).map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-200/70 dark:border-slate-800/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-indigo-500" />
                      {p.title}
                    </span>
                    <span className="text-[10px] text-slate-400">main</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {p.description}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>{p.technologies[0]}</span>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    <span>repo</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
