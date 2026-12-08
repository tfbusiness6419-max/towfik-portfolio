import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  Trash2,
  Pencil,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { GigItem } from '../types';
import { getYouTubeThumbnailUrl } from '../lib/youtube';

interface GigEditorModalProps {
  gig: GigItem | null;
  isDemoAdmin?: boolean;
  onClose: () => void;
  onSave: (updatedGig: GigItem) => Promise<{ firestoreSynced: boolean; error?: string }>;
  onDelete: (gigId: string) => Promise<{ firestoreSynced: boolean; error?: string }>;
}

export const GigEditorModal: React.FC<GigEditorModalProps> = ({
  gig,
  isDemoAdmin = false,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GigItem['category']>('Video Editing');
  const [description, setDescription] = useState('');
  const [mediaType, setMediaType] = useState<GigItem['mediaType']>('video');
  const [mediaUrl, setMediaUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [fiverrUrl, setFiverrUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [toolsInput, setToolsInput] = useState('');
  const [featured, setFeatured] = useState(true);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'warning' | 'error'; message: string } | null>(null);

  // Pre-fill form whenever target gig changes
  useEffect(() => {
    if (!gig) return;
    setTitle(gig.title || '');
    setCategory(gig.category || 'Video Editing');
    setDescription(gig.description || '');
    setMediaType(gig.mediaType || 'video');
    setMediaUrl(gig.mediaUrl || '');
    setThumbnailUrl(gig.thumbnailUrl || '');
    setDuration(gig.duration || '');
    setFiverrUrl(gig.fiverrUrl || 'https://www.fiverr.com');
    setTagsInput((gig.tags || []).join(', '));
    setToolsInput((gig.toolsUsed || []).join(', '));
    setFeatured(Boolean(gig.featured));
    setStatus(null);
    setSaving(false);
    setDeleting(false);
  }, [gig]);

  // Lock background scroll while open & close on Escape
  useEffect(() => {
    if (!gig) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving && !deleting) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [gig, saving, deleting, onClose]);

  if (!gig) return null;

  const resolvedThumbPreview =
    thumbnailUrl.trim() || getYouTubeThumbnailUrl(mediaUrl) || mediaUrl;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedThumbnail =
      thumbnailUrl.trim() || getYouTubeThumbnailUrl(mediaUrl) || '';

    if (!title.trim() || !mediaUrl.trim() || !resolvedThumbnail) {
      setStatus({
        type: 'error',
        message: 'Please provide Title, Media URL, and Thumbnail URL.',
      });
      return;
    }

    setSaving(true);
    setStatus(null);

    const updatedGig: GigItem = {
      ...gig,
      id: gig.id,
      title: title.trim(),
      category,
      description: description.trim(),
      mediaType,
      mediaUrl: mediaUrl.trim(),
      thumbnailUrl: resolvedThumbnail,
      fiverrUrl: fiverrUrl.trim() || 'https://www.fiverr.com',
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      toolsUsed: toolsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      featured,
      createdAt: gig.createdAt || new Date().toISOString(),
    };

    if (duration.trim()) {
      updatedGig.duration = duration.trim();
    } else {
      delete updatedGig.duration;
    }

    try {
      const res = await onSave(updatedGig);
      if (res.firestoreSynced || isDemoAdmin) {
        setStatus({
          type: 'success',
          message: 'Gig updated and synced successfully!',
        });
        setTimeout(() => {
          onClose();
        }, 450);
      } else {
        setStatus({
          type: 'warning',
          message: `Updated locally. (Firestore note: ${res.error || 'Check Firestore rules or connection'})`,
        });
      }
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err?.message || 'Failed to update gig.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteClick = async () => {
    if (!confirm(`Delete "${gig.title}"? This action cannot be undone.`)) return;
    setDeleting(true);
    setStatus(null);
    try {
      await onDelete(gig.id);
      onClose();
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err?.message || 'Failed to delete gig.',
      });
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/92 md:bg-black/85 md:backdrop-blur-md"
        onClick={() => {
          if (!saving && !deleting) onClose();
        }}
      />

      {/* Modal Container */}
      <div
        className="relative bg-[#0c111d] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl z-10 text-white overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Pencil size={16} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Edit Published Gig</h3>
              <p className="text-[11px] font-mono text-gray-400 truncate max-w-[260px] sm:max-w-[380px]">
                ID: {gig.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving || deleting}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            aria-label="Close Edit Modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth p-6 space-y-4"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {status && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                status.type === 'success'
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  : status.type === 'warning'
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                  : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle
                  size={15}
                  className={status.type === 'warning' ? 'text-amber-400 shrink-0' : 'text-rose-400 shrink-0'}
                />
              )}
              <span>{status.message}</span>
            </div>
          )}

          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Gig Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GigItem['category'])}
                className="w-full px-3 py-2.5 rounded-xl bg-[#131b2b] border border-white/10 text-xs sm:text-sm text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="Graphics Design">Graphics Design</option>
                <option value="Video Editing">Video Editing</option>
                <option value="AI Projects">AI Projects (AI Content)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-xs font-mono text-gray-300">Description *</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white resize-none focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* Media Type, Duration & Fiverr Link */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Media Type</label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as GigItem['mediaType'])}
                className="w-full px-3 py-2.5 rounded-xl bg-[#131b2b] border border-white/10 text-xs text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="video">Video (MP4 / YouTube)</option>
                <option value="image">Image (High Res)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Duration (Optional)</label>
              <input
                type="text"
                placeholder="e.g. 0:45"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Fiverr / Order URL</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="https://www.fiverr.com/..."
                  value={fiverrUrl}
                  onChange={(e) => setFiverrUrl(e.target.value)}
                  className="w-full px-3 py-2.5 pr-8 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
                />
                {fiverrUrl && (
                  <a
                    href={fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400"
                    title="Open link"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Demo / Media URL & Thumbnail URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Demo / Media URL *</label>
              <input
                type="text"
                required
                placeholder="Direct MP4, YouTube, or Image URL"
                value={mediaUrl}
                onChange={(e) => {
                  const val = e.target.value;
                  const autoThumb = getYouTubeThumbnailUrl(val);
                  setMediaUrl(val);
                  if (!thumbnailUrl.trim() && autoThumb) {
                    setThumbnailUrl(autoThumb);
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Thumbnail URL *</label>
              <input
                type="text"
                required
                placeholder="Preview image URL"
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Tags & Tools */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="CapCut, Reels, 4K"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-300">Tools Used (comma separated)</label>
              <input
                type="text"
                placeholder="CapCut Pro, Premiere Pro"
                value={toolsInput}
                onChange={(e) => setToolsInput(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Preview + Featured Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3">
              {resolvedThumbPreview ? (
                <img
                  src={resolvedThumbPreview}
                  alt={title || 'Thumbnail preview'}
                  className="w-16 h-11 object-cover rounded-lg bg-black border border-white/10 shrink-0"
                />
              ) : (
                <div className="w-16 h-11 rounded-lg bg-white/5 border border-white/10 shrink-0" />
              )}
              <div>
                <p className="text-xs font-semibold text-white">Card Thumbnail Preview</p>
                <p className="text-[11px] text-gray-400">
                  Changes sync directly to Firestore &amp; showcase grid.
                </p>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-mono text-gray-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded accent-emerald-500"
              />
              <span>Featured</span>
            </label>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleDeleteClick}
              disabled={saving || deleting}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
              <span>{deleting ? 'Deleting...' : 'Delete Gig'}</span>
            </button>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onClose}
                disabled={saving || deleting}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || deleting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-semibold text-xs shadow-lg shadow-emerald-500/25 transition-all"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
