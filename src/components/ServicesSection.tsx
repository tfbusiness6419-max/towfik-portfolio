import React from 'react';
import { 
  Check, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  ExternalLink,
  Zap
} from 'lucide-react';
import { BioData } from '../types';
import { RevealOnScroll } from './RevealOnScroll';

interface ServicesSectionProps {
  bioData: BioData;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ bioData }) => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="hidden md:block absolute top-1/2 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <RevealOnScroll from="right" delay={0}>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3 bg-white/92 md:bg-white/78 dark:bg-transparent md:backdrop-blur-md dark:backdrop-blur-none rounded-3xl px-6 py-6 sm:px-10 sm:py-7 dark:p-0 border border-white/80 dark:border-transparent shadow-lg shadow-sky-950/5 dark:shadow-none dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
              <Zap size={14} />
              <span>FIVERR & CLIENT OFFERINGS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Freelancing <span className="font-serif-instrument italic font-normal text-gradient-emerald">Gig Packages</span>
            </h2>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base">
              Turnaround-ready creative services designed to boost your channel metrics, brand aesthetics, and content marketing conversions.
            </p>
          </div>
        </RevealOnScroll>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bioData.services.map((service, idx) => (
            <RevealOnScroll
              key={service.id}
              from={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx * 90}
              className="h-full"
            >
            <div
              className={`relative h-full bg-white dark:bg-[#0f1623] border rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-lg dark:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                idx === 0 
                  ? 'border-emerald-500/60 dark:border-emerald-500/50 shadow-emerald-500/10 ring-1 ring-emerald-500/20' 
                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              {idx === 0 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[11px] font-mono font-bold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles size={11} />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                    {service.category}
                  </span>
                  {service.startingPrice && (
                    <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                      From {service.startingPrice}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Turnaround Badge */}
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-gray-300 bg-slate-100 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/5">
                  <Clock size={13} className="text-cyan-600 dark:text-cyan-400" />
                  <span>Delivery: {service.deliveryTime}</span>
                </div>

                {/* Deliverables Checklist */}
                <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-white/10">
                  <span className="text-xs font-mono uppercase text-slate-500 dark:text-gray-400 block">Deliverables:</span>
                  {service.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-gray-300">
                      <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Action Button */}
              <div className="pt-6">
                <a
                  href={service.fiverrLink || bioData.fiverrUrl || "https://www.fiverr.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-semibold shadow-md shadow-[#1dbf73]/20 transition-all"
                >
                  <span>Book Gig on Fiverr</span>
                  <ExternalLink size={13} />
                </a>
              </div>

            </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Custom Order Callout */}
        <RevealOnScroll from="left" delay={160}>
          <div className="mt-12 bg-gradient-to-r from-emerald-50 via-white to-cyan-50 dark:from-emerald-950/40 dark:via-[#0f1623] dark:to-cyan-950/40 border border-emerald-200 dark:border-emerald-500/20 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md dark:shadow-none">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Need a Custom Bundle or Long-Term Editing Retainer?
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-300 max-w-xl">
                I collaborate with content creators, agencies, and businesses on ongoing weekly YouTube edits, daily TikTok shorts, and brand marketing campaigns.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black font-semibold text-sm dark:hover:bg-gray-100 transition-colors shadow-lg shrink-0"
            >
              <span>Message Directly</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
};
