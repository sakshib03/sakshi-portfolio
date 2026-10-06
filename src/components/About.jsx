import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personalInfo } = portfolioData;

  const coreValues = [
    {
      title: "Clean & Scalable Architecture",
      desc: "Writing maintainable, well-structured React & React Native code with reusable components and optimized state management.",
      icon: "fa-layer-group"
    },
    {
      title: "AI Integration & LLMs",
      desc: "Building real-world AI applications using LangChain, OpenAI APIs, and Ollama to turn raw data into intelligent user workflows.",
      icon: "fa-robot"
    },
    {
      title: "Cross-Platform Excellence",
      desc: "Delivering seamless user experiences across web (React.js) and mobile (React Native & Expo) platforms.",
      icon: "fa-mobile-screen-button"
    },
    {
      title: "Ownership & Collaboration",
      desc: "Driving feature development with strong ownership, quick technology adaptation, and active remote team communication.",
      icon: "fa-users-gear"
    }
  ];

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Professional Profile</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Summary Text Card */}
          <div className="lg:col-span-7 glass-card p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">
              Passionate Software Developer Specializing in AI & Full-Stack Apps
            </h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              I am a <strong className="text-white">Software Development Engineer</strong> at <strong>Onesmarter Inc.</strong> with hands-on experience building scalable, user-friendly mobile and web applications. My tech stack centers around <strong className="text-sky-400">React.js, React Native, Node.js, JavaScript, Python</strong>, and database systems.
            </p>
            <p className="text-slate-300 leading-relaxed mb-6">
              During my time at Onesmarter Inc., I have spearheaded AI projects like <strong className="text-sky-400">MedLife.AI</strong> (Healthcare Assistant), <strong className="text-sky-400">KidsBot / Learning Buddy</strong> (Kids AI App), and <strong className="text-sky-400">One AI</strong> (MSSQL Natural Language DB Chatbot using Ollama & LangChain).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              {coreValues.map((val, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-sky-500/30 transition-colors">
                  <div className="text-sky-400 text-xl mb-2">
                    <i className={`fa-solid ${val.icon}`}></i>
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{val.title}</h4>
                  <p className="text-slate-400 text-xs leading-normal">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Info Quick Sheet */}
          <div className="lg:col-span-5 glass-card p-8 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold text-white pb-4 mb-6 border-b border-white/10">
              Quick Highlights
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex flex-col gap-1 pb-3 border-b border-white/5">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-user-gear text-sky-400"></i> Current Position
                </span>
                <span className="font-semibold text-white">Jr. Programmer @ Onesmarter Inc. (Remote USA)</span>
              </li>

              <li className="flex flex-col gap-1 pb-3 border-b border-white/5">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-graduation-cap text-sky-400"></i> Degree & Academics
                </span>
                <span className="font-semibold text-white">B.E. Computer Engineering (9.05 CGPA)</span>
              </li>

              <li className="flex flex-col gap-1 pb-3 border-b border-white/5">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-award text-sky-400"></i> Certification
                </span>
                <span className="font-semibold text-white">Oracle Agentic AI Certified Foundations Associate</span>
              </li>

              <li className="flex flex-col gap-1 pb-3 border-b border-white/5">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-ribbon text-sky-400"></i> Honors
                </span>
                <span className="font-semibold text-white">Lila Poonawalla Foundation Scholar</span>
              </li>

              <li className="flex flex-col gap-1 pb-3 border-b border-white/5">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-sky-400"></i> Location
                </span>
                <span className="font-semibold text-white">{personalInfo.location}</span>
              </li>

              <li className="flex flex-col gap-1">
                <span className="text-xs uppercase font-bold text-slate-400 flex items-center gap-2">
                  <i className="fa-solid fa-envelope text-sky-400"></i> Direct Email
                </span>
                <a href={`mailto:${personalInfo.email}`} className="font-semibold text-sky-400 hover:underline">
                  {personalInfo.email}
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
