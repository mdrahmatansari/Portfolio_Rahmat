import React, { useState } from 'react';
import { Terminal, Layout, Database, Wrench, Cpu, Compass, Search } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getCategoryDetails = (iconName) => {
    switch (iconName) {
      case 'Terminal':
        return {
          icon: <Terminal className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          dot: 'bg-indigo-400',
          borderHover: 'hover:border-indigo-500/50',
        };
      case 'Layout':
        return {
          icon: <Layout className="w-5 h-5 text-purple-400" />,
          bg: 'bg-purple-500/15',
          dot: 'bg-purple-400',
          borderHover: 'hover:border-purple-500/50',
        };
      case 'Database':
        return {
          icon: <Database className="w-5 h-5 text-emerald-400" />,
          bg: 'bg-emerald-500/15',
          dot: 'bg-emerald-400',
          borderHover: 'hover:border-emerald-500/50',
        };
      case 'Wrench':
        return {
          icon: <Wrench className="w-5 h-5 text-amber-400" />,
          bg: 'bg-amber-500/15',
          dot: 'bg-amber-400',
          borderHover: 'hover:border-amber-500/50',
        };
      case 'Cpu':
        return {
          icon: <Cpu className="w-5 h-5 text-cyan-400" />,
          bg: 'bg-cyan-500/15',
          dot: 'bg-cyan-400',
          borderHover: 'hover:border-cyan-500/50',
        };
      case 'Compass':
        return {
          icon: <Compass className="w-5 h-5 text-pink-400" />,
          bg: 'bg-pink-500/15',
          dot: 'bg-pink-400',
          borderHover: 'hover:border-pink-500/50',
        };
      default:
        return {
          icon: <Terminal className="w-5 h-5 text-indigo-400" />,
          bg: 'bg-indigo-500/15',
          dot: 'bg-indigo-400',
          borderHover: 'hover:border-indigo-500/50',
        };
    }
  };

  const filteredCategories = skillCategories.filter((cat) => {
    if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const matchesTitle = cat.title.toLowerCase().includes(query);
    const matchesSkill = cat.skills.some((s) => s.toLowerCase().includes(query));
    return matchesTitle || matchesSkill;
  });

  return (
    <section id="skills" className="py-20 relative bg-slate-100/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <span>// 02. Technical Arsenal</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Skills &amp; Competencies
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
              Categorized core competencies across software engineering, web frameworks, and computer science theory.
            </p>
          </div>

          {/* Search Filter Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by skill or domain..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
            }`}
          >
            All Disciplines
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const details = getCategoryDetails(cat.icon);
            return (
              <div
                key={cat.id}
                className={`relative p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:shadow-md ${details.borderHover} transition-all duration-200 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-2xl ${details.bg} group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-xs`}>
                      {details.icon}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700/60">
                      {cat.skills.length} skills
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, idx) => {
                      const isMatched = searchQuery && skill.toLowerCase().includes(searchQuery.toLowerCase());
                      return (
                        <span
                          key={idx}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer ${
                            isMatched
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-md shadow-indigo-500/30'
                              : 'bg-slate-800/80 text-slate-200 border border-slate-700/60 hover:border-slate-500 hover:text-white'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${details.dot} shrink-0`} />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
