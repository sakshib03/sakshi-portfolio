import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="glass-card w-full max-w-2xl bg-[#131b2e] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-900/90">
          <div>
            <span className="text-[10px] uppercase font-bold text-sky-400 tracking-widest">{project.badge}</span>
            <h3 className="text-xl font-bold text-white">{project.title}</h3>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-xl"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm">
          
          <div>
            <h4 className="text-xs uppercase font-bold text-slate-400 mb-2">Project Description</h4>
            <p className="leading-relaxed">{project.description}</p>
          </div>

          {project.metrics && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center gap-3">
              <i className="fa-solid fa-chart-line text-lg"></i>
              <span>Project Impact: {project.metrics}</span>
            </div>
          )}

          <div>
            <h4 className="text-xs uppercase font-bold text-slate-400 mb-3">Key Technical Contributions</h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <i className="fa-solid fa-circle-check text-sky-400 text-xs mt-1 flex-shrink-0"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase font-bold text-slate-400 mb-2">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
