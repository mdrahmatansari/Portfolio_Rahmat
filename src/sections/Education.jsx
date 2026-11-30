import React from 'react';
import { MapPin, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400">
            <span>// 05. Academic Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; Coursework
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Undergraduate Computer Science engineering curriculum grounded in systems architecture, algorithms, and core engineering principles.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-indigo-500/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12">
          {educationTimeline.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Pin Indicator */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-4 border-cyan-500 flex items-center justify-center shadow-md shadow-cyan-500/20">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>

              {/* Education Main Card */}
              <div className="group relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-md hover:shadow-lg transition-all duration-200 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-5">
                  <div>
                    <span className="inline-block text-xs font-mono font-bold text-cyan-300 bg-cyan-500/15 px-3 py-1 rounded-full border border-cyan-500/30 mb-2">
                      {item.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-base font-medium text-slate-300 mt-1">
                      {item.institution}
                    </p>
                    <p className="text-xs sm:text-sm text-indigo-400 font-mono">
                      Affiliated with {item.affiliation}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono space-y-1">
                    <span className="flex items-center gap-1.5 bg-slate-800 px-3 py-1 rounded-lg text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>

                {/* Relevant Coursework */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    Key Computer Science Coursework:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                    {item.coursework.map((course, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 font-mono"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
