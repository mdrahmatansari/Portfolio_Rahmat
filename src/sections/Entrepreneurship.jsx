import React from 'react';
import { Target, ArrowUpRight } from 'lucide-react';
import { entrepreneurshipVenture, personalInfo } from '../data/portfolioData';

export default function Entrepreneurship() {
  return (
    <section id="beyond-code" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <span>// 04. Entrepreneurship &amp; Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Beyond Code
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Technology is the engine; entrepreneurship is the vision. Exploring brand building, user resonance, and long-term ventures.
          </p>
        </div>

        {/* Feature Banner: ZARQUIN® Lifestyle */}
        <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-purple-950/20 to-slate-900 text-white border border-purple-500/25 p-8 sm:p-10 md:p-12 shadow-2xl overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-purple-600/10 blur-[100px] pointer-events-none -z-0" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  FEATURED VENTURE CONCEPT
                </span>
                <span className="text-xs font-mono text-slate-400">
                  ● Founded by {personalInfo.name}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-5xl font-black tracking-wider bg-gradient-to-r from-amber-200 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  {entrepreneurshipVenture.brand}
                </h3>
                <p className="text-lg sm:text-xl font-medium text-slate-400 tracking-wide mt-1">
                  — {entrepreneurshipVenture.tagline} —
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {entrepreneurshipVenture.description}
              </p>

              {/* Vision Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-purple-500/20 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-purple-300">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span>The Long-Term Vision</span>
                </div>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {entrepreneurshipVenture.vision}
                </p>
              </div>

              {/* Three Strategic Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {entrepreneurshipVenture.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1"
                  >
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">
                      {pillar.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual: Lifestyle Brand Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-sm w-full group">
                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-lg bg-slate-950">
                  <img
                    src="/assets/projects/zarquin.png"
                    alt="ZARQUIN Lifestyle Brand Platform"
                    className="w-full h-56 sm:h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white tracking-wide">
                        ZARQUIN® Apparel
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Fearless &amp; Premium Lifestyle
                      </span>
                    </div>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <span>Store Concept</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
