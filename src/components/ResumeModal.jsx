import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { personalInfo, experience, projects, skills, education, certifications, achievements } = portfolioData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="glass-card w-full max-w-4xl bg-[#131b2e] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-file-pdf text-xl text-sky-400"></i>
            <h3 className="text-lg font-bold text-white">Resume Preview - Sakshi Bhagat</h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-sky-500 text-white text-xs font-bold uppercase tracking-wider hover:bg-sky-400 transition-colors flex items-center gap-2"
            >
              <i className="fa-solid fa-print"></i> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-xl"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white text-slate-900 font-sans text-xs leading-relaxed" id="printable-resume-area">
          
          {/* Header */}
          <div className="text-center pb-4 mb-4 border-b-2 border-slate-900">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{personalInfo.name.toUpperCase()}</h1>
            <div className="text-xs font-bold text-sky-700 uppercase tracking-widest my-1">{personalInfo.role}</div>
            <div className="text-[11px] text-slate-600 flex flex-wrap justify-center gap-2">
              <span>{personalInfo.email}</span> | 
              <span>{personalInfo.phone}</span> | 
              <span>{personalInfo.location}</span> | 
              <span>GitHub: {personalInfo.github}</span> | 
              <span>LinkedIn: {personalInfo.linkedin}</span>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-4">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-1.5">Summary</h2>
            <p className="text-slate-700">{personalInfo.summary}</p>
          </div>

          {/* Experience */}
          <div className="mb-4">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-3">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.title} – {exp.company}</span>
                  <span>{exp.period}</span>
                </div>
                <div className="italic text-[11px] text-slate-600 mb-1">{exp.location}</div>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Projects */}
          <div className="mb-4">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">Key Projects & Applications</h2>
            {projects.slice(0, 4).map((p) => (
              <div key={p.id} className="mb-2">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{p.title} ({p.company})</span>
                  <span className="text-emerald-700 text-[11px]">{p.metrics}</span>
                </div>
                <p className="text-slate-700 mb-0.5">{p.description}</p>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div className="mb-4">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-1.5">Technical Skills</h2>
            <div className="space-y-0.5 text-slate-700">
              <p><strong>Programming Languages:</strong> Java, JavaScript, Python, SQL</p>
              <p><strong>Libraries / Frameworks:</strong> React.js, React Native, Tailwind CSS, Node.js, Django, LangChain, ChakraUI</p>
              <p><strong>Tools & Platforms:</strong> GitHub, Postman, Vercel, Figma, Expo, Ollama, OpenAI APIs</p>
              <p><strong>Databases:</strong> MySQL, MSSQL Server</p>
            </div>
          </div>

          {/* Education */}
          <div className="mb-4">
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">Education</h2>
            {education.map((edu, idx) => (
              <div key={idx} className="mb-2 flex justify-between">
                <div>
                  <strong className="text-slate-900">{edu.degree}</strong>
                  <div className="text-slate-600">{edu.institution}</div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-800">{edu.grade}</span>
                  <div className="text-slate-500">{edu.period}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h2 className="text-xs font-extrabold text-slate-900 uppercase border-b border-slate-300 pb-1 mb-1.5">Certifications & Achievements</h2>
            <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
              {certifications.map((c, idx) => (
                <li key={idx}><strong>{c.title}</strong> ({c.issuer} - {c.date})</li>
              ))}
              {achievements.map((a, idx) => (
                <li key={idx}><strong>{a.title}</strong> ({a.period}): {a.description}</li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
