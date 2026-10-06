import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { personalInfo, stats } = portfolioData;

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Blur Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
              <span>{personalInfo.status}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Building Next-Gen <span className="gradient-text">AI-Powered</span> Mobile & Web Applications
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Software Development Engineer with hands-on expertise building enterprise AI chatbots, cross-platform mobile apps, and scalable web solutions using <strong className="text-sky-400">React.js</strong>, <strong className="text-sky-400">React Native</strong>, <strong className="text-sky-400">Node.js</strong>, and <strong className="text-sky-400">Python</strong>.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 rounded-xl shadow-xl shadow-sky-500/20 transition-all hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-rocket"></i> Explore AI Projects
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-white/10 rounded-xl transition-all"
              >
                <i className="fa-regular fa-paper-plane"></i> Get In Touch
              </a>
              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-sky-400 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 rounded-xl transition-all"
              >
                <i className="fa-solid fa-eye"></i> View Resume
              </button>
            </div>

            {/* Quick Contact & Socials Bar */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/10 w-full text-xs text-slate-400">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <i className="fa-brands fa-linkedin text-base text-sky-400"></i> LinkedIn
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <i className="fa-brands fa-github text-base text-sky-400"></i> GitHub
              </a>
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <i className="fa-solid fa-envelope text-base text-sky-400"></i> {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <i className="fa-solid fa-phone text-base text-sky-400"></i> {personalInfo.phone}
              </a>
            </div>

          </div>

          {/* Right Visual Tech Code Card */}
          <div className="lg:col-span-5 relative">
            <div className="glass-card rounded-2xl p-6 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <span className="font-mono text-xs text-slate-400">Sakshi.developer.js</span>
              </div>

              <div className="font-mono text-xs sm:text-sm leading-relaxed text-slate-300">
                <p className="text-pink-400"><span className="text-sky-400">const</span> engineer = &#123;</p>
                <p className="pl-4"><span className="text-indigo-400">name</span>: <span className="text-emerald-400">"Sakshi Bhagat"</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">role</span>: <span className="text-emerald-400">"SDE @ Onesmarter Inc"</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">location</span>: <span className="text-emerald-400">"Remote, USA / Pune India"</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">coreTech</span>: [</p>
                <p className="pl-8 text-emerald-400">"React.js", "React Native", "Node.js",</p>
                <p className="pl-8 text-emerald-400">"Python", "LangChain", "OpenAI APIs"</p>
                <p className="pl-4">],</p>
                <p className="pl-4"><span className="text-indigo-400">academicExcellence</span>: <span className="text-amber-400">"9.05 CGPA"</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">certification</span>: <span className="text-amber-400">"Oracle Agentic AI Certified"</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">status</span>: <span className="text-emerald-400">"Shipping Production Code"</span></p>
                <p className="text-pink-400">&#125;;</p>
              </div>
            </div>

            {/* Floating Metric Badges */}
            <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-3 p-3.5 bg-[#131b2e] border border-white/10 rounded-xl shadow-xl backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center text-lg">
                <i className="fa-solid fa-award"></i>
              </div>
              <div>
                <div className="text-xs font-bold text-white">Oracle Agentic AI</div>
                <div className="text-[10px] text-slate-400">Certified Associate</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-3 p-3.5 bg-[#131b2e] border border-white/10 rounded-xl shadow-xl backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-lg">
                <i className="fa-solid fa-bolt"></i>
              </div>
              <div>
                <div className="text-xs font-bold text-white">Onesmarter Inc.</div>
                <div className="text-[10px] text-slate-400">Jr. Programmer (Remote USA)</div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Key Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10">
          {stats.map((item, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-sky-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-xl flex-shrink-0">
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <div>
                <div className="text-xl font-extrabold text-white">{item.value}</div>
                <div className="text-xs font-medium text-slate-400">{item.label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
