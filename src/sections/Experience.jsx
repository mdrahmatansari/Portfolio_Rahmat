import React from 'react';
import { Calendar, MapPin, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { workExperience } from '../data/portfolioData';

export default function Experience() {
  const getBadgeStyle = (idx) => {
    switch (idx) {
      case 0: return 'bg-violet-500/15 text-violet-300 border-violet-500/35';
      case 1: return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35';
      case 2: return 'bg-pink-500/15 text-pink-300 border-pink-500/35';
      case 3: return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      case 4: return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
      default: return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35';
    }
  };

  return (
    <section id="experience" className="py-20 relative bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400">
            <span>// 05. Professional Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience &amp; Leadership
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Hands-on professional roles across AI evaluation, brand ambassadorship, product testing, and startup founding.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l-2 border-indigo-500/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
          {workExperience.map((exp, index) => (
            <div key={exp.id || index} className="relative group">
              {/* Timeline Pin Indicator with colorful gradient */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-4 border-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" />
              </div>

              {/* Experience Card */}
              <div className="group relative overflow-hidden p-6 sm:p-7 rounded-2xl bg-slate-900 border border-slate-800 shadow-md hover:shadow-lg hover:border-slate-700 transition-all duration-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${getBadgeStyle(index)}`}>
                        {exp.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        ● {exp.employmentType}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {exp.role}
                    </h3>

                    <p className="text-sm font-semibold text-indigo-400 mt-0.5 flex items-center gap-2">
                      <span>{exp.organization}</span>
                      {exp.projectUrl && (
                        <a
                          href={exp.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-xs text-cyan-400 hover:text-cyan-300 font-normal underline"
                        >
                          <span>Live Platform</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono space-y-1">
                    <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {exp.period} ({exp.duration})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {exp.location} • {exp.workMode}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Contribution Points */}
                <div className="space-y-2 pt-1">
                  {exp.points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
