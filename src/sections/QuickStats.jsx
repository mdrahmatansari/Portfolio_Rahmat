import React from 'react';
import { GraduationCap, Code2, Hammer, Rocket } from 'lucide-react';
import { quickStats } from '../data/portfolioData';

export default function QuickStats() {
  const getStatTheme = (id) => {
    switch (id) {
      case 'student':
        return {
          icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
          iconBg: 'bg-emerald-500/15',
          borderHover: 'hover:border-emerald-500/50',
        };
      case 'builder':
        return {
          icon: <Code2 className="w-5 h-5 text-cyan-400" />,
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
          iconBg: 'bg-cyan-500/15',
          borderHover: 'hover:border-cyan-500/50',
        };
      case 'experience':
        return {
          icon: <Hammer className="w-5 h-5 text-purple-400" />,
          badge: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
          iconBg: 'bg-purple-500/15',
          borderHover: 'hover:border-purple-500/50',
        };
      case 'entrepreneur':
        return {
          icon: <Rocket className="w-5 h-5 text-amber-400" />,
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
          iconBg: 'bg-amber-500/15',
          borderHover: 'hover:border-amber-500/50',
        };
      default:
        return {
          icon: <Code2 className="w-5 h-5 text-indigo-400" />,
          badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25',
          iconBg: 'bg-indigo-500/15',
          borderHover: 'hover:border-indigo-500/50',
        };
    }
  };

  return (
    <section className="py-12 border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickStats.map((stat) => {
            const theme = getStatTheme(stat.id);
            return (
              <div
                key={stat.id}
                className={`p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-md ${theme.borderHover} transition-all duration-200 group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border ${theme.badge}`}>
                    {stat.badge}
                  </span>
                  <div className={`p-2 rounded-xl ${theme.iconBg} group-hover:scale-110 transition-transform`}>
                    {theme.icon}
                  </div>
                </div>
                <h3 className="font-bold text-base text-white tracking-tight">
                  {stat.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
