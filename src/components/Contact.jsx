import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personalInfo } = portfolioData;
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Contact
          </h2>
          <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Let's build together + Minimal Icon Only Buttons */}
          <div className="md:col-span-5 flex flex-col gap-6 font-sans">
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Let's build together
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you need a full-stack quick-commerce application, a robust Node.js backend microservice, or an intuitive mobile app, feel free to drop a message or reach out across channels.
              </p>
            </div>

            {/* Clean Icon-Only Buttons Row */}
            <div className="flex items-center gap-3 mt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-sky-500 hover:border-sky-500 transition-colors flex items-center justify-center w-11 h-11"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <i className="fa-brands fa-github text-lg"></i>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-sky-500 hover:border-sky-500 transition-colors flex items-center justify-center w-11 h-11"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <i className="fa-brands fa-linkedin-in text-lg"></i>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-sky-500 hover:border-sky-500 transition-colors flex items-center justify-center w-11 h-11"
                title="Email"
                aria-label="Email"
              >
                <i className="fa-solid fa-envelope text-lg"></i>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="p-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-sky-500 hover:border-sky-500 transition-colors flex items-center justify-center w-11 h-11"
                title="Phone"
                aria-label="Phone"
              >
                <i className="fa-solid fa-phone text-lg"></i>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="md:col-span-7 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs">
              {sent && (
                <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-md">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:border-sky-500 outline-none text-xs"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Email</label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:border-sky-500 outline-none text-xs"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Message</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Enter your message details"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:border-sky-500 outline-none text-xs resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-lg bg-sky-500 text-white font-bold hover:bg-sky-600 transition-colors text-xs uppercase tracking-wider shadow-sm"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
