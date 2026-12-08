import React, { useState, useMemo } from 'react';
import { 
  Layers, 
  Play, 
  Image as ImageIcon, 
  ExternalLink, 
  Eye,
  Pencil
} from 'lucide-react';
import { GigItem, Category } from '../types';
import { getYouTubeThumbnailUrl } from '../lib/youtube';
import { RevealOnScroll } from './RevealOnScroll';

interface ShowcaseSectionProps {
  gigs: GigItem[];
  onSelectGig: (gig: GigItem) => void;
  isAdminLoggedIn?: boolean;
  onEditGig?: (gig: GigItem) => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  gigs,
  onSelectGig,
  isAdminLoggedIn = false,
  onEditGig,
}) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Graphics Design', 'Video Editing', 'AI Projects'];

  const filteredGigs = useMemo(() => {
    if (activeCategory === 'All') return gigs;
    return gigs.filter(g => g.category === activeCategory);
  }, [gigs, activeCategory]);

  return (
    <section id="showcase" className="py-24 relative overflow-hidden bg-sky-950/[0.04] dark:bg-transparent transition-colors duration-300">
      
      {/* Background Glows */}
      <div className="hidden md:block absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="hidden md:block absolute bottom-10 left-10 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <RevealOnScroll from="left" className="max-w-2xl" delay={0}>
            <div className="space-y-3 bg-white/92 md:bg-white/78 dark:bg-transparent md:backdrop-blur-md dark:backdrop-blur-none rounded-3xl p-6 sm:p-7 dark:p-0 border border-white/80 dark:border-transparent shadow-lg shadow-sky-950/5 dark:shadow-none dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                <Layers size={14} />
                <span>FREELANCING GIGS & SHOWCASE</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Featured Work & <span className="font-serif-instrument italic font-normal text-gradient-emerald">Live Demos</span>
              </h2>
              <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base">
                Explore recent graphics designs, viral video edits, and generative AI concept productions. Click any card to preview media or order.
              </p>
            </div>
          </RevealOnScroll>

          {/* Filter Pills */}
          <RevealOnScroll from="right" delay={100}>
            <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-white/[0.03] p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-semibold'
                      : 'text-slate-600 dark:text-gray-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        {/* Gigs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGigs.map((gig, idx) => {
            const isVideo = gig.mediaType === 'video';

            return (
              <RevealOnScroll
                key={gig.id}
                from={idx % 2 === 0 ? 'left' : 'right'}
                delay={Math.min(idx, 5) * 80}
                className="h-full"
              >
              <div
                className="group relative h-full bg-white dark:bg-[#0f1623] border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-emerald-500/50 dark:hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Media Thumbnail Container */}
                <div 
                  className="relative aspect-[16/10] overflow-hidden bg-slate-900 dark:bg-[#070b12] cursor-pointer"
                  onClick={() => onSelectGig(gig)}
                >
                  <img
                    src={gig.thumbnailUrl || getYouTubeThumbnailUrl(gig.mediaUrl) || gig.mediaUrl}
                    alt={gig.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-[0.92] group-hover:brightness-100"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Media Type Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-black/60 backdrop-blur-md text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 shadow-sm">
                      {isVideo ? <Play size={11} className="fill-emerald-400" /> : <ImageIcon size={11} />}
                      <span>{gig.category}</span>
                    </span>
                  </div>

                  {/* Duration Tag if video */}
                  {gig.duration && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-black/70 backdrop-blur-md text-white border border-white/10">
                        {gig.duration}
                      </span>
                    </div>
                  )}

                  {/* Center Play/Inspect Hover Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/90 text-white flex items-center justify-center shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                      {isVideo ? <Play size={24} className="fill-white ml-0.5" /> : <Eye size={24} />}
                    </div>
                  </div>

                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 
                      onClick={() => onSelectGig(gig)}
                      className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors cursor-pointer line-clamp-1"
                    >
                      {gig.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                      {gig.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {gig.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectGig(gig)}
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 flex items-center gap-1 transition-colors"
                    >
                      <span>Preview Demo</span>
                      <Eye size={13} />
                    </button>

                    <div className="flex items-center gap-2">
                      {isAdminLoggedIn && onEditGig && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditGig(gig);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors"
                          title="Edit Gig"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                      )}

                      <a
                        href={gig.fiverrUrl || "https://www.fiverr.com"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1dbf73] hover:bg-[#19a463] text-white text-xs font-semibold shadow-sm transition-transform active:scale-95"
                      >
                        <span>Order on Fiverr</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>

                </div>

              </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {filteredGigs.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl">
            <p className="text-slate-500 dark:text-gray-400">No projects found in this category.</p>
          </div>
        )}

      </div>
    </section>
  );
};
