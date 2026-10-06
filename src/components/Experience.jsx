import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Career Milestone</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Work Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Timeline Items */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-10 border-l-2 border-slate-800 space-y-12">
          {experience.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Icon Marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-10 h-10 rounded-full bg-[#131b2e] border-2 border-sky-500 flex items-center justify-center text-sky-400 shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-briefcase text-sm"></i>
              </div>

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-sky-500/40 transition-all shadow-xl">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="text-sm font-semibold text-sky-400 flex items-center gap-2 mt-1">
                      <i className="fa-solid fa-building"></i> {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono font-medium">
                      <i className="fa-regular fa-calendar-days text-sky-400"></i> {exp.period}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <i className="fa-solid fa-location-dot text-rose-400"></i> {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6 text-sm text-slate-300">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <i className="fa-solid fa-circle-check text-sky-400 text-xs mt-1 flex-shrink-0"></i>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-medium"
                    >
                      {skill}
                    </span>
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
