import React from 'react';
import { 
  ArrowRight, 
  MapPin, 
  Sparkles, 
  Video, 
  Palette, 
  Cpu, 
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { BioData } from '../types';
import { RevealOnScroll } from './RevealOnScroll';

interface HeroProps {
  bioData: BioData;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ bioData, onExploreWork }) => {
  const marqueeItems = [
    "GRAPHICS DESIGN",
    "CANVA PRO SPECIALIST",
    "CAPCUT VIDEO EDITING",
    "ADOBE PHOTOSHOP",
    "TIKTOK & REELS HOOKS",
    "YOUTUBE THUMBNAILS (HIGH CTR)",
    "AI IMAGE GENERATION",
    "MIDJOURNEY PROMPTING",
    "AI VIDEO CREATION",
    "PREMIERE PRO EDITING",
    "FIVERR FREELANCER",
  ];

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden">
      
      {/* Background Ambience */}
      <div className="hidden md:block absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-emerald-500/15 via-cyan-500/10 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="hidden md:block absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="hidden md:block absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Presentation */}
          <div className="lg:col-span-7 space-y-6 text-left bg-white/92 md:bg-white/78 dark:bg-transparent md:backdrop-blur-md dark:backdrop-blur-none rounded-3xl p-6 sm:p-8 dark:p-0 border border-white/80 dark:border-transparent shadow-xl shadow-sky-950/10 dark:shadow-none dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]">
            
            {/* Status Pills */}
            <RevealOnScroll immediate from="left" delay={0}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  {bioData.statusText || "Available for Freelance & Fiverr Gigs"}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-slate-700 dark:text-gray-300 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
                  <MapPin size={13} className="text-emerald-600 dark:text-emerald-400" />
                  <span>Naogaon, Rajshahi, BD</span>
                </span>
              </div>
            </RevealOnScroll>

            {/* Main Name & Title */}
            <RevealOnScroll immediate from="left" delay={90}>
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                  Hi, I'm <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400">
                    {bioData.displayName}
                  </span>
                </h1>

                <p className="font-serif-instrument text-2xl sm:text-3xl lg:text-4xl italic text-slate-700 dark:text-gray-300 font-normal">
                  Graphics Designer, Video Editor & AI Content Creator
                </p>
              </div>
            </RevealOnScroll>

            {/* Description */}
            <RevealOnScroll immediate from="left" delay={170}>
              <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl leading-relaxed">
                {bioData.headline || "Crafting high-converting visual branding, high-retention CapCut & Premiere Pro edits, and cutting-edge generative AI workflows for global creators and businesses."}
              </p>
            </RevealOnScroll>

            {/* Skill tags */}
            <RevealOnScroll immediate from="left" delay={240}>
              <div className="flex flex-wrap gap-2 pt-2">
                <div className="flex items-center gap-1.5 text-xs font-mono bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-slate-700 dark:text-gray-300 shadow-sm dark:shadow-none">
                  <Palette size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span>Canva & Photoshop</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-slate-700 dark:text-gray-300 shadow-sm dark:shadow-none">
                  <Video size={14} className="text-cyan-600 dark:text-cyan-400" />
                  <span>CapCut & Premiere Pro</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-slate-700 dark:text-gray-300 shadow-sm dark:shadow-none">
                  <Cpu size={14} className="text-purple-600 dark:text-purple-400" />
                  <span>Midjourney & AI Workflows</span>
                </div>
              </div>
            </RevealOnScroll>

            {/* Call to Actions */}
            <RevealOnScroll immediate from="left" delay={310}>
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={onExploreWork}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <span>Explore Work & Gigs</span>
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={bioData.fiverrUrl || "https://www.fiverr.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-semibold text-sm sm:text-base shadow-md shadow-[#1dbf73]/20 transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <span>Order on Fiverr</span>
                  <ExternalLink size={16} />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-gray-200 hover:text-slate-950 dark:hover:text-white font-medium text-sm sm:text-base shadow-sm dark:shadow-none transition-colors"
                >
                  <MessageSquare size={16} />
                  <span>Contact Me</span>
                </a>
              </div>
            </RevealOnScroll>

            {/* Stats row */}
            <RevealOnScroll immediate from="left" delay={380}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-white/10 max-w-lg">
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                    {bioData.experienceYears || "3+"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-gray-400 font-mono">Years Experience</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                    {bioData.projectsCompleted || "80+"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-gray-400 font-mono">Designs & Edits</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">
                    {bioData.happyClientsRate || "100%"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-gray-400 font-mono">Quality Rating</span>
                </div>
              </div>
            </RevealOnScroll>

          </div>

          {/* Right Column: Towfik's Portrait & Floating Badges */}
          <div className="lg:col-span-5 flex justify-center relative">
            <RevealOnScroll immediate from="right" delay={140} className="w-full max-w-[360px] sm:max-w-[420px]">
              <div className="relative w-full aspect-[4/5] group">

                {/* Photo Container */}
                <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-2xl">
                  <img
                    src={bioData.profileImage || "/images/towfik.jpg"}
                    alt={bioData.fullName}
                    className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('unsplash')) {
                        target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80";
                      }
                    }}
                  />

                  {/* Subtle gradient vignette overlay at the bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 pointer-events-none" />

                  {/* Bottom card identity tag */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#0a0e17]/92 md:bg-[#0c111d]/85 md:backdrop-blur-md border border-white/15 rounded-2xl p-3.5 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          {bioData.fullName}
                        </p>
                        <p className="text-xs text-emerald-400 font-mono mt-0.5">
                          Creative Media & AI Specialist
                        </p>
                      </div>
                      <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                        <Sparkles size={16} />
                      </span>
                    </div>
                  </div>

                </div>

                {/* Floating Badge 1: Top Right */}
                <RevealOnScroll immediate from="right" distance={28} delay={340} className="absolute -top-4 -right-4 sm:-right-6 z-20">
                  <div className="bg-white/95 dark:bg-[#0c111d]/95 md:dark:bg-[#0c111d]/90 md:backdrop-blur-md border border-slate-200 dark:border-white/15 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5 animate-bounce-slow">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Video size={16} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-900 dark:text-white">CapCut & Premiere</span>
                      <span className="block text-[10px] text-slate-500 dark:text-gray-400 font-mono">4K Short-Form Edit</span>
                    </div>
                  </div>
                </RevealOnScroll>

                {/* Floating Badge 2: Mid-Left */}
                <RevealOnScroll immediate from="left" distance={28} delay={420} className="absolute bottom-28 -left-4 sm:-left-8 z-20">
                  <div className="bg-white/95 dark:bg-[#0c111d]/95 md:dark:bg-[#0c111d]/90 md:backdrop-blur-md border border-slate-200 dark:border-white/15 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/15 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                      <Palette size={16} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-900 dark:text-white">Canva & Photoshop</span>
                      <span className="block text-[10px] text-slate-500 dark:text-gray-400 font-mono">High CTR Visuals</span>
                    </div>
                  </div>
                </RevealOnScroll>

              </div>
            </RevealOnScroll>
          </div>

        </div>
      </div>

      {/* Skills Marquee Ribbon */}
      <RevealOnScroll from="left" delay={80}>
        <div className="w-full mt-16 py-3.5 bg-white/92 md:bg-white/75 dark:bg-[#0a0e17]/90 md:dark:bg-[#0c111d]/70 md:backdrop-blur-md dark:backdrop-blur-none border-y border-white/70 dark:border-white/10 overflow-hidden">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {marqueeItems.concat(marqueeItems).map((item, index) => (
            <div key={index} className="flex items-center gap-8 text-xs font-mono font-semibold tracking-wider text-slate-700 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
            </div>
          ))}
        </div>
      </div>
      </RevealOnScroll>

    </section>
  );
};
