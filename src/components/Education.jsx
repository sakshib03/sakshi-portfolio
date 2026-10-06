import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Academic Foundation</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Education & Degrees</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-xl">
                    <i className="fa-solid fa-graduation-cap"></i>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold font-mono">
                    {edu.gradeBadge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white mb-2">{edu.degree}</h3>
                <div className="text-sm font-semibold text-sky-400 mb-2 flex items-center gap-2">
                  <i className="fa-solid fa-university"></i> {edu.institution}
                </div>
                <div className="text-xs font-mono text-slate-400 mb-6">
                  <i className="fa-regular fa-calendar-days text-sky-400 mr-1.5"></i> {edu.period}
                </div>

                <div className="space-y-2">
                  {edu.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                      <i className="fa-solid fa-check text-sky-400 mt-0.5"></i>
                      <span>{item}</span>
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
