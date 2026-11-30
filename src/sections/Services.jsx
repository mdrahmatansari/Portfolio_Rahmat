import React from 'react';
import { Globe, LayoutTemplate, Sparkles, GraduationCap, Palette, CloudUpload, ArrowRight, MessageSquare } from 'lucide-react';
import { services } from '../data/portfolioData';

export default function Services() {
  const getServiceDetails = (iconName) => {
    switch (iconName) {
      case 'Globe':
        return {
          icon: <Globe className="w-5 h-5 text-blue-400" />,
          bg: 'bg-blue-500/15',
          borderHover: 'hover:border-blue-500/50',
        };
      case 'LayoutTemplate':
        return {
          icon: <LayoutTemplate className="w-5 h-5 text-purple-400" />,
          bg: 'bg-purple-500/15',
          borderHover: 'hover:border-purple-500/50',
        };
      case 'Sparkles':
        return {
          icon: <Sparkles className="w-5 h-5 text-amber-400" />,
          bg: 'bg-amber-500/15',
          borderHover: 'hover:border-amber-500/50',
        };
      case 'GraduationCap':
        return {
          icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
          bg: 'bg-emerald-500/15',
          borderHover: 'hover:border-emerald-500/50',
        };
      case 'Palette':
        return {
          icon: <Palette className="w-5 h-5 text-rose-400" />,
          bg: 'bg-rose-500/15',
          borderHover: 'hover:border-rose-500/50',
        };
      case 'CloudUpload':
        return {
          icon: <CloudUpload className="w-5 h-5 text-cyan-400" />,
          bg: 'bg-cyan-500/15',
          borderHover: 'hover:border-cyan-500/50',
        };
      default:
        return {
          icon: <Globe className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          borderHover: 'hover:border-indigo-500/50',
        };
    }
  };

  return (
    <section id="services" className="py-20 relative bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400">
            <span>// 07. Offerings &amp; Collaborations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Services &amp; Capabilities
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Available for select freelance engagements, development consultations, frontend engineering, and academic technology builds.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((srv) => {
            const details = getServiceDetails(srv.icon);
            return (
              <div
                key={srv.id}
                className={`p-6 rounded-2xl bg-slate-900 border border-slate-800 ${details.borderHover} shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${details.bg} group-hover:scale-110 transition-transform`}>
                      {details.icon}
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-cyan-400 transition-colors"
                  >
                    <span>Discuss requirements</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout Prompt */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/40 border border-indigo-500/30 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              Have a project in mind? Let’s talk.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Whether you need a full website, a React component architecture, or guidance on student project prototypes.
            </p>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-500/25 transition-all shrink-0 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Start Conversation</span>
          </a>
        </div>
      </div>
    </section>
  );
}
