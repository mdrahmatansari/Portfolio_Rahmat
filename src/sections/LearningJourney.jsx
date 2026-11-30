import React from 'react';
import { Code, Globe, Cpu, Wrench, Layers, TrendingUp, Sparkles } from 'lucide-react';
import { learningJourney, buildingHighlights } from '../data/portfolioData';

export default function LearningJourney() {
  const getTrackDetails = (iconName) => {
    switch (iconName) {
      case 'Code':
        return {
          icon: <Code className="w-5 h-5 text-blue-400" />,
          bg: 'bg-blue-500/15',
          borderHover: 'hover:border-blue-500/50',
          badgeText: 'text-blue-400',
        };
      case 'Globe':
        return {
          icon: <Globe className="w-5 h-5 text-cyan-400" />,
          bg: 'bg-cyan-500/15',
          borderHover: 'hover:border-cyan-500/50',
          badgeText: 'text-cyan-400',
        };
      case 'Cpu':
        return {
          icon: <Cpu className="w-5 h-5 text-purple-400" />,
          bg: 'bg-purple-500/15',
          borderHover: 'hover:border-purple-500/50',
          badgeText: 'text-purple-400',
        };
      case 'Wrench':
        return {
          icon: <Wrench className="w-5 h-5 text-amber-400" />,
          bg: 'bg-amber-500/15',
          borderHover: 'hover:border-amber-500/50',
          badgeText: 'text-amber-400',
        };
      case 'Layers':
        return {
          icon: <Layers className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          borderHover: 'hover:border-indigo-500/50',
          badgeText: 'text-indigo-400',
        };
      case 'TrendingUp':
        return {
          icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
          bg: 'bg-emerald-500/15',
          borderHover: 'hover:border-emerald-500/50',
          badgeText: 'text-emerald-400',
        };
      default:
        return {
          icon: <Code className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          borderHover: 'hover:border-indigo-500/50',
          badgeText: 'text-indigo-400',
        };
    }
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400">
            <span>// 06. Continuous Evolution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Learning Journey &amp; Milestones
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            A continuous loop of learning, coding, testing, and refining across core computational topics and practical product ventures.
          </p>
        </div>

        {/* 6 Learning Paths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {learningJourney.map((path, idx) => {
            const details = getTrackDetails(path.icon);
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-slate-900 border border-slate-800 ${details.borderHover} shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${details.bg} group-hover:scale-110 transition-transform`}>
                      {details.icon}
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      Track 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {path.category}
                  </h3>
                  <div className={`mt-1 text-xs font-mono ${details.badgeText} font-medium`}>
                    {path.items}
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {path.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section: What I'm Building (Achievements / Highlights) */}
        <div className="p-8 sm:p-10 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-xs font-mono uppercase font-bold tracking-wider text-indigo-400">
              Active Focus &amp; Impact
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              What I’m Building
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Transparent, verified milestones reflecting actual execution rather than inflated metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {buildingHighlights.map((hl) => (
              <div
                key={hl.id}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3.5 transition-all duration-200 hover:border-slate-700"
              >
                <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400 shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {hl.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {hl.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
