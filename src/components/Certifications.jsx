import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications, achievements } = portfolioData;

  return (
    <section id="certifications" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Verified Credentials</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Certifications & Honors</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {certifications.map((cert, idx) => (
            <div key={idx} className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-sky-500/40 transition-all flex items-start gap-5">
              
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500/20 to-indigo-600/20 border border-sky-500/30 flex items-center justify-center text-sky-400 text-2xl flex-shrink-0">
                <i className={`fa-solid ${cert.icon}`}></i>
              </div>

              <div className="flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">{cert.issuer}</span>
                  <span className="text-xs font-mono text-slate-400">{cert.date}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <div className="text-xs font-mono text-slate-400 mb-3">
                    Credential ID: <span className="text-slate-300">{cert.credentialId}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {cert.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Achievements Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {achievements.map((ach, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl flex-shrink-0">
                <i className="fa-solid fa-trophy"></i>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-1">{ach.title}</h4>
                <p className="text-slate-300 text-xs">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
