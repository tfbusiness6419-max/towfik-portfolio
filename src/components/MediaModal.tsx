import React, { useEffect } from 'react';
import { X, ExternalLink, Sparkles, Tag, CheckCircle2 } from 'lucide-react';
import { GigItem } from '../types';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
} from '../lib/youtube';

interface MediaModalProps {
  gig: GigItem | null;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({ gig, onClose }) => {
  const youtubeId = gig ? extractYouTubeVideoId(gig.mediaUrl) : null;
  const embedUrl = gig ? getYouTubeEmbedUrl(gig.mediaUrl, false) : null;
  const watchUrl = gig ? getYouTubeWatchUrl(gig.mediaUrl) : null;
  const isYouTube = Boolean(youtubeId && embedUrl);
  const isDirectVideo = Boolean(gig && gig.mediaType === 'video' && !isYouTube);

  useEffect(() => {
    if (!gig) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gig, onClose]);

  if (!gig) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/92 md:bg-black/85 md:backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className="relative bg-white dark:bg-[#0c111d] border border-slate-200 dark:border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl z-10 text-slate-900 dark:text-white animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Bar */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {gig.category}
            </span>
            {gig.duration && (
              <span className="text-xs font-mono text-slate-600 dark:text-gray-400 bg-slate-100 dark:bg-white/5 px-2.5 py-0.5 rounded-full">
                ⏱ {gig.duration}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-gray-400 hover:text-slate-950 dark:hover:text-white transition-colors"
            aria-label="Close Modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >

        {/* Media Player / Viewer Viewport */}
        <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[580px] overflow-hidden">
          {isYouTube && embedUrl ? (
            <iframe
              src={embedUrl}
              title={gig.title}
              className="w-full aspect-video border-0 pointer-events-auto"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : isDirectVideo ? (
            <video
              src={gig.mediaUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[560px] w-auto max-w-full rounded-md shadow-lg"
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={gig.mediaUrl || gig.thumbnailUrl}
              alt={gig.title}
              className="max-h-[560px] w-auto max-w-full object-contain mx-auto transition-transform duration-300"
            />
          )}
        </div>

        {/* Watch on YouTube fallback link */}
        {isYouTube && watchUrl && (
          <div className="flex items-center justify-between gap-3 px-6 py-2.5 bg-slate-50 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/10">
            <span className="text-[11px] font-mono text-slate-600 dark:text-gray-400">
              Having trouble with the embedded player?
            </span>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300 text-xs font-medium transition-colors shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 fill-current shrink-0"
                aria-hidden="true"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>Watch on YouTube</span>
              <ExternalLink size={11} />
            </a>
          </div>
        )}

        {/* Content Info & Actions */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {gig.title}
            </h3>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              {gig.description}
            </p>
          </div>

          {/* Tools & Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
            {gig.toolsUsed && gig.toolsUsed.length > 0 && (
              <div className="flex items-center gap-1.5 mr-4 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <Sparkles size={14} />
                <span>Tools: {gig.toolsUsed.join(', ')}</span>
              </div>
            )}
            
            {gig.tags && gig.tags.map(tag => (
              <span 
                key={tag}
                className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/5 flex items-center gap-1"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-white/10">
            <div className="text-xs text-slate-500 dark:text-gray-400 flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Customized for client requirements • Fast turnaround</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={gig.fiverrUrl || "https://www.fiverr.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1dbf73] hover:bg-[#19a463] text-white font-semibold text-sm shadow-lg shadow-[#1dbf73]/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Hire / Order on Fiverr</span>
                <ExternalLink size={15} />
              </a>

              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-gray-200 text-sm font-medium transition-colors"
              >
                <span>Inquire Directly</span>
              </a>
            </div>
          </div>

        </div>
        </div>

      </div>
    </div>
  );
};
