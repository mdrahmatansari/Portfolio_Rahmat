import React from 'react';
import { FileText, Eye, CheckCircle2 } from 'lucide-react';

export default function ResumeCta({ onOpenResume }) {
  return (
    <section className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl p-8 sm:p-12 bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 text-white border border-indigo-500/30 shadow-2xl overflow-hidden text-center space-y-6">

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-medium text-indigo-300 bg-indigo-500/15 border border-indigo-500/30">
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>Curriculum Vitae</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              Want to know more about my journey?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              View my interactive resume to explore my education, technical skills, projects and experience in detail.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenResume}
                type="button"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-95 shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4 text-white" />
                <span>View Full Resume</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Updated 2026
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Verified Academics
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                No Fabricated Metrics
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
