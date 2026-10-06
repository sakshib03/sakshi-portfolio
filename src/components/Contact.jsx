import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personalInfo } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [toastMessage, setToastMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setToastMessage(`Thank you, ${formData.name}! Your message has been received.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setToastMessage(''), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Connect With Me</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Get In Touch</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-indigo-600 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 glass-card p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">Let's Discuss Opportunities</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              I am open to full-time Software Engineering roles, React / React Native development, and AI application projects. Reach out via email, phone, or LinkedIn!
            </p>

            <div className="space-y-4">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-sky-500/40 transition-all">
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-lg flex-shrink-0">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Email Address</div>
                  <div className="text-sm font-semibold text-white break-all">{personalInfo.email}</div>
                </div>
              </a>

              <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-sky-500/40 transition-all">
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-lg flex-shrink-0">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Phone / Mobile</div>
                  <div className="text-sm font-semibold text-white">{personalInfo.phone}</div>
                </div>
              </a>

              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-sky-500/40 transition-all">
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-lg flex-shrink-0">
                  <i className="fa-brands fa-linkedin-in"></i>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">LinkedIn Profile</div>
                  <div className="text-sm font-semibold text-white">linkedin.com/in/sakshi-bhagat-a6753a261</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-white/5">
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-lg flex-shrink-0">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-white">Pune District, Maharashtra, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 glass-card p-8 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold text-white mb-6">Send Me a Message</h3>

            {toastMessage && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-semibold flex items-center gap-3">
                <i className="fa-solid fa-circle-check text-lg"></i>
                <span>{toastMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">Your Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="SDE Opportunity / Project Discussion"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-2">Message *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Hi Sakshi, I viewed your portfolio and would love to connect..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 rounded-xl shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
