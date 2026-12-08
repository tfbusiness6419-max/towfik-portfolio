import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ExternalLink,
  Copy,
  Check,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BioData } from '../types';
import { resolveSocialLinks } from '../lib/socialLinks';
import { RevealOnScroll } from './RevealOnScroll';

interface ContactSectionProps {
  bioData: BioData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ bioData }) => {
  const socialLinks = resolveSocialLinks(bioData);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Short-Form Video Editing',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#06b6d4', '#1dbf73']
    });

    setSubmitted(true);
    setTimeout(() => {
      const mailtoUrl = `mailto:${bioData.email}?subject=Project Inquiry from ${encodeURIComponent(formData.name)} (${formData.service})&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
      )}`;
      window.open(mailtoUrl, '_blank');
    }, 800);
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="hidden md:block absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <RevealOnScroll from="left" delay={0}>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3 bg-white/92 md:bg-white/78 dark:bg-transparent md:backdrop-blur-md dark:backdrop-blur-none rounded-3xl px-6 py-6 sm:px-10 sm:py-7 dark:p-0 border border-white/80 dark:border-transparent shadow-lg shadow-sky-950/5 dark:shadow-none dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
              <MessageSquare size={14} />
              <span>GET IN TOUCH</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Let's Build Something <span className="font-serif-instrument italic font-normal text-gradient-emerald">Remarkable</span>
            </h2>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base">
              Have a project in mind, need custom YouTube thumbnails, or want high-velocity short-form edits? Reach out directly or order via Fiverr.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <RevealOnScroll from="left" delay={0}>
            <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-lg dark:shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-gray-400 block">Direct Email</span>
                    <a 
                      href={`mailto:${bioData.email}`} 
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      {bioData.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(bioData.email, 'email')}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check size={16} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>
            </div>
            </RevealOnScroll>

            {/* Phone & WhatsApp Card */}
            <RevealOnScroll from="right" delay={75}>
            <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-lg dark:shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-gray-400 block">Phone & WhatsApp</span>
                    <a 
                      href={socialLinks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      {bioData.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => copyToClipboard(bioData.phone, 'phone')}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check size={16} className="text-cyan-600 dark:text-cyan-400" /> : <Copy size={16} />}
                  </button>
                  <a
                    href={socialLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                    title="Open WhatsApp"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
            </RevealOnScroll>

            {/* Social & Messaging Links Card */}
            <RevealOnScroll from="left" delay={140}>
            <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-lg dark:shadow-xl space-y-3 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-gray-400">
                  Social &amp; Direct Profiles
                </span>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  Quick Connect
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                {/* LinkedIn */}
                <RevealOnScroll from="left" distance={24} delay={160}>
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                  className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/10 dark:hover:bg-[#0A66C2]/20 text-slate-700 dark:text-gray-200 hover:text-[#0A66C2] dark:hover:text-sky-300 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg
                    className="w-8 h-8 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_4px_12px_rgba(10,102,194,0.55)]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="0.5" y="0.5" width="23" height="23" rx="5.2" fill="#0A66C2" />
                    <circle cx="7.4" cy="7.5" r="1.45" fill="#FFFFFF" />
                    <rect x="6.15" y="10.2" width="2.5" height="7.9" rx="0.4" fill="#FFFFFF" />
                    <path
                      d="M10.9 10.2h2.4v1.1h.04c.34-.64 1.16-1.32 2.4-1.32 2.56 0 3.04 1.68 3.04 3.88v4.24h-2.54v-3.76c0-.9-.02-2.05-1.25-2.05-1.25 0-1.44.98-1.44 1.98v3.83H10.9v-7.9Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <span className="text-[11px] font-medium">LinkedIn</span>
                </a>
                </RevealOnScroll>

                {/* Facebook */}
                <RevealOnScroll from="right" distance={24} delay={215}>
                <a
                  href={socialLinks.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook Profile"
                  aria-label="Facebook Profile"
                  className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#1877F2]/60 hover:bg-[#1877F2]/10 dark:hover:bg-[#1877F2]/20 text-slate-700 dark:text-gray-200 hover:text-[#1877F2] dark:hover:text-blue-300 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg
                    className="w-8 h-8 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_4px_12px_rgba(24,119,242,0.55)]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="fbBadgeClip">
                        <circle cx="12" cy="12" r="11.5" />
                      </clipPath>
                    </defs>
                    <circle cx="12" cy="12" r="11.5" fill="#1877F2" />
                    <path
                      clipPath="url(#fbBadgeClip)"
                      d="M15.85 15.2l.48-3.15h-3.02V10c0-.86.42-1.7 1.78-1.7h1.38V5.62s-1.25-.21-2.44-.21c-2.5 0-4.13 1.51-4.13 4.25v2.39H7.14v3.15H9.9v8.5h3.41v-8.5h2.54Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <span className="text-[11px] font-medium">Facebook</span>
                </a>
                </RevealOnScroll>

                {/* Instagram */}
                <RevealOnScroll from="left" distance={24} delay={270}>
                <a
                  href={socialLinks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram Profile"
                  aria-label="Instagram Profile"
                  className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-pink-500/60 hover:bg-pink-500/10 dark:hover:bg-pink-500/15 text-slate-700 dark:text-gray-200 hover:text-pink-600 dark:hover:text-pink-300 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg
                    className="w-8 h-8 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_4px_12px_rgba(221,42,123,0.55)]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="igBrandGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F58529" />
                        <stop offset="35%" stopColor="#DD2A7B" />
                        <stop offset="70%" stopColor="#8134AF" />
                        <stop offset="100%" stopColor="#515BD4" />
                      </linearGradient>
                    </defs>
                    <rect x="0.5" y="0.5" width="23" height="23" rx="6.2" fill="url(#igBrandGrad)" />
                    <rect
                      x="4.5"
                      y="4.5"
                      width="15"
                      height="15"
                      rx="4.2"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.75"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.5"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.75"
                    />
                    <circle cx="16.45" cy="7.55" r="1.05" fill="#FFFFFF" />
                  </svg>
                  <span className="text-[11px] font-medium">Instagram</span>
                </a>
                </RevealOnScroll>

                {/* WhatsApp */}
                <RevealOnScroll from="right" distance={24} delay={325}>
                <a
                  href={socialLinks.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  aria-label="Chat on WhatsApp"
                  className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#25D366]/60 hover:bg-[#25D366]/10 dark:hover:bg-[#25D366]/15 text-slate-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-[#25D366] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg
                    className="w-8 h-8 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_4px_12px_rgba(37,211,102,0.55)]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="11.5" fill="#25D366" />
                    <path
                      fill="#FFFFFF"
                      d="M12.03 5.2a6.78 6.78 0 0 0-5.85 10.22L5.3 18.7l3.38-.88a6.77 6.77 0 0 0 3.35.88h.01a6.78 6.78 0 0 0 6.77-6.77 6.78 6.78 0 0 0-6.78-6.73Zm0 12.34h-.01a5.6 5.6 0 0 1-2.86-.78l-.2-.12-2.01.52.54-1.95-.13-.21a5.59 5.59 0 1 1 4.67 2.54Z"
                    />
                    <path
                      fill="#FFFFFF"
                      d="M15.1 13.73c-.17-.09-1-.49-1.15-.55-.16-.05-.27-.08-.38.09-.12.16-.44.54-.54.66-.1.11-.2.13-.37.04-.17-.08-.71-.26-1.36-.84-.5-.45-.84-1-.94-1.17-.1-.17-.01-.26.07-.34.08-.08.17-.2.26-.3.08-.1.11-.17.17-.28.05-.11.03-.21-.02-.3-.04-.08-.38-.92-.52-1.26-.13-.33-.27-.28-.38-.29h-.33c-.11 0-.3.04-.46.21-.16.17-.6.59-.6 1.43 0 .84.61 1.66.7 1.77.08.12 1.2 1.84 2.91 2.58.41.18.73.28.97.36.41.13.78.11 1.07.07.33-.05 1-.41 1.14-.8.14-.4.14-.74.1-.81-.04-.07-.15-.12-.32-.2Z"
                    />
                  </svg>
                  <span className="text-[11px] font-medium">WhatsApp</span>
                </a>
                </RevealOnScroll>
              </div>
            </div>
            </RevealOnScroll>

            {/* Location & Timezone Card */}
            <RevealOnScroll from="right" delay={210}>
            <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-lg dark:shadow-xl space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 dark:text-gray-400 block">Based In</span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Naogaon Sadar, Rajshahi, Bangladesh (GMT+6)
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-gray-400 pt-2 border-t border-slate-100 dark:border-white/5">
                Working smoothly with international clients across US, UK, Europe, Australia & Asia time zones.
              </p>
            </div>
            </RevealOnScroll>

            {/* Fiverr Gig Highlight Banner */}
            <RevealOnScroll from="left" delay={280}>
            <div className="bg-gradient-to-tr from-emerald-50 via-white to-teal-50 dark:from-[#1dbf73]/20 dark:via-[#0f1623] dark:to-emerald-950/20 border border-emerald-200 dark:border-[#1dbf73]/30 rounded-2xl p-6 shadow-lg dark:shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-[#1dbf73]">FIVERR VERIFIED SERVICES</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#1dbf73]/15 dark:bg-[#1dbf73]/20 text-emerald-700 dark:text-[#1dbf73] border border-[#1dbf73]/30">
                  Secure Escrow
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-gray-200 mb-4">
                Prefer placing your order through Fiverr's protected milestone and payment system?
              </p>
              <a
                href={bioData.fiverrUrl || "https://www.fiverr.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-semibold shadow-md shadow-[#1dbf73]/20 transition-all"
              >
                <span>Go to Towfik's Fiverr</span>
                <ExternalLink size={14} />
              </a>
            </div>
            </RevealOnScroll>

          </div>

          {/* Right Column: Inquiry Form */}
          <RevealOnScroll from="right" delay={120} className="lg:col-span-7">
          <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-lg dark:shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Sparkles size={18} className="text-emerald-600 dark:text-emerald-400" />
              <span>Send a Quick Project Inquiry</span>
            </h3>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 size={36} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-300 max-w-md mx-auto">
                  Your inquiry has been compiled and is ready to send. Towfik will review your project brief and respond promptly!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-xs font-mono text-slate-700 dark:text-gray-300 transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-600 dark:text-gray-300 block">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-600 dark:text-gray-300 block">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-600 dark:text-gray-300 block">Interested Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#131b2b] border border-slate-200 dark:border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-slate-900 dark:text-white transition-colors"
                  >
                    <option value="Short-Form Video Editing (CapCut/Premiere)">Short-Form Video Editing (TikTok/Reels/Shorts)</option>
                    <option value="YouTube Thumbnails & Banners">YouTube Thumbnails & Banners (High CTR)</option>
                    <option value="Canva Social Media Branding Kit">Canva Social Media Branding Kit</option>
                    <option value="AI Image & Video Generation">AI Image & Video Generation</option>
                    <option value="Full Retainer / Long-Term Collaboration">Full Retainer / Long-Term Collaboration</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-600 dark:text-gray-300 block">Project Brief & Details *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your brand, video ideas, deadline, or references..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
                >
                  <Send size={16} />
                  <span>Send Project Message</span>
                </button>
              </form>
            )}

          </div>
          </RevealOnScroll>

        </div>

      </div>
    </section>
  );
};
