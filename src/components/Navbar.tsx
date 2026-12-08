import React, { useState, useEffect } from 'react';
import { 
  Moon, 
  Sun, 
  Menu, 
  X, 
  ExternalLink, 
  Briefcase, 
  User, 
  Layers, 
  Mail,
  ShieldCheck
} from 'lucide-react';
import { BioData } from '../types';

interface NavbarProps {
  bioData: BioData;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  bioData,
  darkMode,
  setDarkMode,
  onOpenAdmin,
  isAdminLoggedIn
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#showcase', icon: Layers },
    { label: 'Services', href: '#services', icon: Briefcase },
    { label: 'Bio-Data', href: '#biodata', icon: User },
    { label: 'Contact', href: '#contact', icon: Mail },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-white/95 dark:bg-[#0a0e17]/95 md:bg-white/85 md:dark:bg-[#0a0e17]/85 md:backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm dark:shadow-lg' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Identity */}
          <a
            href="#"
            className={`flex items-center gap-3 group transition-all duration-300 ${
              scrolled
                ? ''
                : 'bg-white/92 md:bg-white/75 dark:bg-transparent md:backdrop-blur-md dark:backdrop-blur-none px-3 py-1.5 dark:p-0 rounded-2xl border border-white/80 dark:border-transparent shadow-sm dark:shadow-none'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-white dark:bg-[#0c111d] rounded-[10px] flex items-center justify-center font-bold text-slate-900 dark:text-white font-mono text-lg">
                TA
              </div>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white block leading-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {bioData.displayName}
              </span>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400/90 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Freelancer & Creator
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md shadow-sm dark:shadow-none">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Theme Toggle, Admin Pill, Fiverr CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/10 hover:scale-105 transition-all"
              title={darkMode ? "Switch to Day (Light) Mode" : "Switch to Night (Dark) Mode"}
              aria-label={darkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
            >
              {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            {/* Admin Badge if logged in */}
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="flex items-center gap-1.5 text-xs font-mono bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-full hover:bg-emerald-500/25 dark:hover:bg-emerald-500/30 transition-colors"
              >
                <ShieldCheck size={14} />
                <span>Admin Active</span>
              </button>
            )}

            {/* Fiverr CTA */}
            <a
              href={bioData.fiverrUrl || "https://www.fiverr.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1dbf73] hover:bg-[#19a463] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-[#1dbf73]/20 hover:shadow-[#1dbf73]/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Fiverr Gigs</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300"
              aria-label={darkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
            >
              {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#0c111d] border-b border-slate-200 dark:border-white/10 px-6 py-6 mt-3 space-y-4 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                >
                  <Icon size={18} className="text-emerald-600 dark:text-emerald-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
            <a
              href={bioData.fiverrUrl || "https://www.fiverr.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#1dbf73] text-white py-3 rounded-xl font-semibold shadow-md"
            >
              <span>Visit Fiverr Profile</span>
              <ExternalLink size={16} />
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center justify-center gap-2 text-xs font-mono text-slate-500 dark:text-gray-400 py-2 hover:text-slate-900 dark:hover:text-white"
            >
              <ShieldCheck size={14} />
              <span>Admin Access</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
