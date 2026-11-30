import React from 'react';
import { BookOpen, Cpu, Sparkles, Flame, MapPin, GraduationCap, Compass } from 'lucide-react';
import { personalInfo, personalValues } from '../data/portfolioData';

export default function About() {
  const getValueTheme = (iconName) => {
    switch (iconName) {
      case 'BookOpen':
        return {
          icon: <BookOpen className="w-5 h-5 text-cyan-400" />,
          bg: 'bg-cyan-500/15',
          borderHover: 'hover:border-cyan-500/50',
          tagColor: 'text-cyan-400',
        };
      case 'Cpu':
        return {
          icon: <Cpu className="w-5 h-5 text-purple-400" />,
          bg: 'bg-purple-500/15',
          borderHover: 'hover:border-purple-500/50',
          tagColor: 'text-purple-400',
        };
      case 'Sparkles':
        return {
          icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
          bg: 'bg-emerald-500/15',
          borderHover: 'hover:border-emerald-500/50',
          tagColor: 'text-emerald-400',
        };
      case 'Flame':
        return {
          icon: <Flame className="w-5 h-5 text-amber-400" />,
          bg: 'bg-amber-500/15',
          borderHover: 'hover:border-amber-500/50',
          tagColor: 'text-amber-400',
        };
      default:
        return {
          icon: <Compass className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          borderHover: 'hover:border-indigo-500/50',
          tagColor: 'text-indigo-400',
        };
    }
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <span>// 01. Background &amp; Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Passionate about turning computational concepts and ideas into practical, high-impact digital tools.
          </p>
        </div>

        {/* Two Column Layout: Profile Card + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl p-6 bg-slate-900 border border-slate-800 shadow-xl overflow-hidden group">
              {/* Subtle vibrant accent top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500" />

              {/* Profile Image (Md Rahmat Ansari) */}
              <div className="relative aspect-square max-w-[320px] mx-auto mt-2">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-700/60 w-full h-full shadow-md">
                  <img
                    src={personalInfo.profileImage || "/assets/profile.jpg"}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Identity Details */}
              <div className="mt-6 text-center space-y-2">
                <h3 className="text-xl font-bold text-white">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-mono text-indigo-400">
                  {personalInfo.role}
                </p>

                <div className="pt-3 flex flex-col gap-2 text-xs text-slate-300 font-mono text-left bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Location: <strong className="text-white">{personalInfo.location}</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>College: <strong className="text-white">{personalInfo.college}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Affiliation: <strong className="text-white">{personalInfo.university}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story & Approach */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-slate-800 space-y-5 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Engineering Solutions That Bridge Ideas &amp; Utility
              </h3>

              {personalInfo.aboutStory.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-slate-300 leading-relaxed text-sm sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              {/* Personal motto with gradient border */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/30 text-sm font-mono text-slate-200">
                <p className="font-semibold bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">"{personalInfo.tagline}"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Operating Values Grid (Learn -> Build -> Improve -> Create) */}
        <div className="space-y-8">
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Core Principles &amp; Operating Values
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              The continuous loop behind every project, line of code, and digital initiative.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {personalValues.map((val) => {
              const theme = getValueTheme(val.icon);
              return (
                <div
                  key={val.id}
                  className={`group relative p-6 rounded-2xl bg-slate-900 border border-slate-800 ${theme.borderHover} shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-slate-500">
                        {val.step}
                      </span>
                      <div className={`p-2.5 rounded-xl ${theme.bg} group-hover:scale-110 transition-transform`}>
                        {theme.icon}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white tracking-tight">
                      {val.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {val.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <span className={`text-[10px] font-mono ${theme.tagColor} font-semibold uppercase tracking-wider`}>
                      {val.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
