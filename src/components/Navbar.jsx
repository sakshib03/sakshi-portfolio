import React, { useState } from 'react';

export default function Navbar({ darkMode, setDarkMode, onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0b0f19]/85 dark:bg-[#0b0f19]/85 backdrop-blur-md border-b border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
            <i className="fa-solid fa-code text-lg"></i>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-sky-400 transition-colors">
              Sakshi<span className="text-sky-400">.Bhagat</span>
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">SDE @ Onesmarter</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-sky-400 hover:bg-sky-500/10 rounded-lg transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className="w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-white/10 flex items-center justify-center transition-all hover:scale-105"
          >
            {darkMode ? <i className="fa-solid fa-sun text-amber-400"></i> : <i className="fa-solid fa-moon text-indigo-400"></i>}
          </button>

          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 rounded-xl shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5"
          >
            <i className="fa-solid fa-file-pdf"></i> Resume
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-slate-800 border border-white/10 text-slate-200 flex items-center justify-center"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#131b2e] border-b border-white/10 px-4 pt-3 pb-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 text-sm font-semibold text-slate-200 hover:text-sky-400 hover:bg-sky-500/10 rounded-lg"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="mt-2 w-full py-3 text-center text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl"
          >
            <i className="fa-solid fa-file-pdf mr-2"></i> View Resume
          </button>
        </div>
      )}
    </header>
  );
}
