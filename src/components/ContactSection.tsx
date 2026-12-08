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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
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

            {/* Phone & WhatsApp Card */}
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

            {/* Social & Messaging Links Card */}
            <div className="bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-lg dark:shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-gray-400">
                  Social &amp; Direct Profiles
                </span>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  Quick Connect
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {/* LinkedIn */}
                <a
                  href={socialLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                  className="group flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 dark:hover:bg-[#0A66C2]/15 text-slate-700 dark:text-gray-200 hover:text-[#0A66C2] dark:hover:text-sky-400 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span className="text-[11px] font-medium">LinkedIn</span>
                </a>

                {/* Facebook */}
                <a
                  href={socialLinks.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook Profile"
                  aria-label="Facebook Profile"
                  className="group flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 dark:hover:bg-[#1877F2]/15 text-slate-700 dark:text-gray-200 hover:text-[#1877F2] dark:hover:text-blue-400 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                  </svg>
                  <span className="text-[11px] font-medium">Facebook</span>
                </a>

                {/* Instagram */}
                <a
                  href={socialLinks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram Profile"
                  aria-label="Instagram Profile"
                  className="group flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 dark:hover:bg-pink-500/15 text-slate-700 dark:text-gray-200 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                  <span className="text-[11px] font-medium">Instagram</span>
                </a>

                {/* WhatsApp */}
                <a
                  href={socialLinks.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  aria-label="Chat on WhatsApp"
                  className="group flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-[#25D366]/50 hover:bg-[#25D366]/10 dark:hover:bg-[#25D366]/15 text-slate-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-[#25D366] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.19-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23m4.52 10.22c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.07-.11-.23-.17-.48-.29Z" />
                  </svg>
                  <span className="text-[11px] font-medium">WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Location & Timezone Card */}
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

            {/* Fiverr Gig Highlight Banner */}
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

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-lg dark:shadow-xl">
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

        </div>

      </div>
    </section>
  );
};
