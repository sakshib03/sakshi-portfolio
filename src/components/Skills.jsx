import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Technical Stack</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Skills & Competencies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Programming & Frameworks */}
          <div className="glass-card p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-white/10">
              <i className="fa-solid fa-code text-2xl text-sky-400"></i>
              <h3 className="text-xl font-bold text-white">Programming Languages</h3>
            </div>

            <div className="space-y-5">
              {skills.programming.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-semibold text-slate-200 mb-2">
                    <span>{item.name}</span>
                    <span className="text-sky-400 font-mono text-xs">{item.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Libraries */}
          <div className="glass-card p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-white/10">
              <i className="fa-solid fa-layer-group text-2xl text-sky-400"></i>
              <h3 className="text-xl font-bold text-white">Libraries & Frameworks</h3>
            </div>

            <div className="space-y-5">
              {skills.frameworks.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-semibold text-slate-200 mb-2">
                    <span>{item.name}</span>
                    <span className="text-sky-400 font-mono text-xs">{item.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="glass-card p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-white/10">
              <i className="fa-solid fa-screwdriver-wrench text-2xl text-sky-400"></i>
              <h3 className="text-xl font-bold text-white">Tools & Platforms</h3>
            </div>

            <div className="space-y-5">
              {skills.tools.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-semibold text-slate-200 mb-2">
                    <span>{item.name}</span>
                    <span className="text-sky-400 font-mono text-xs">{item.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Databases & Soft Skills */}
          <div className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-white/10">
                <i className="fa-solid fa-database text-2xl text-sky-400"></i>
                <h3 className="text-xl font-bold text-white">Databases</h3>
              </div>

              <div className="space-y-4 mb-8">
                {skills.databases.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm font-semibold text-slate-200 mb-2">
                      <span>{item.name}</span>
                      <span className="text-sky-400 font-mono text-xs">{item.level}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full transition-all duration-1000"
                        style={{ width: `${item.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/10">
                <i className="fa-solid fa-user-check text-xl text-sky-400"></i>
                <h4 className="text-lg font-bold text-white">Soft Skills & Mindset</h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.softSkills.map((s, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold border border-white/5">
                    <i className="fa-solid fa-check text-sky-400 mr-1.5"></i> {s}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
