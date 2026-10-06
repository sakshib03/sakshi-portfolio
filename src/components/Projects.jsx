import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ onOpenProjectModal }) {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AI Apps", "Web Apps", "Java Systems"];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Featured Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineering & AI Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 scale-105'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="glass-card rounded-2xl border border-white/10 hover:border-sky-500/40 transition-all shadow-xl flex flex-col overflow-hidden group"
            >
              
              {/* Card Banner Header */}
              <div className="p-6 bg-gradient-to-br from-slate-900 to-[#131b2e] border-b border-white/10 flex flex-col gap-3 relative">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[11px] font-bold uppercase tracking-wider">
                    {proj.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{proj.company}</span>
                </div>

                <h3 className="text-lg font-extrabold text-white group-hover:text-sky-400 transition-colors leading-snug">
                  {proj.title}
                </h3>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                
                <div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  {/* Impact Metric Badge */}
                  {proj.metrics && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2 mb-4">
                      <i className="fa-solid fa-chart-line text-sm"></i>
                      <span>{proj.metrics}</span>
                    </div>
                  )}

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {proj.tech.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <button
                  onClick={() => onOpenProjectModal(proj)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-sky-500/20 text-sky-400 hover:text-white border border-white/10 hover:border-sky-500/40 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <i className="fa-solid fa-circle-info"></i> View Project Breakdown
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
