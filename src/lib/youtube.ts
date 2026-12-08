/**
 * Extracts the 11-character YouTube video ID from watch, youtu.be, shorts, embed, or live URLs.
 */
export function extractYouTubeVideoId(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(normalized);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      const match = id?.match(/^[a-zA-Z0-9_-]{11}/);
      return match ? match[0] : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = parsed.searchParams.get('v');
      const vMatch = vParam?.match(/^[a-zA-Z0-9_-]{11}/);
      if (vMatch) {
        return vMatch[0];
      }

      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments.length >= 2 && ['shorts', 'embed', 'live', 'v'].includes(segments[0])) {
        const segMatch = segments[1].match(/^[a-zA-Z0-9_-]{11}/);
        return segMatch ? segMatch[0] : null;
      }
    }
  } catch {
    // Fall back to regex matching for malformed URLs
  }

  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
  );
  return match?.[1] ?? null;
}

/**
 * Returns the YouTube embed URL for a given YouTube link, or null if not a YouTube URL.
 */
export function getYouTubeEmbedUrl(rawUrl?: string, autoplay = false): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  if (!videoId) return null;
  return `https://www.youtube.com/embed/${videoId}${autoplay ? '?autoplay=1' : ''}`;
}

/**
 * Returns the canonical YouTube watch URL (https://www.youtube.com/watch?v=VIDEO_ID).
 */
export function getYouTubeWatchUrl(rawUrl?: string): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  if (!videoId) return null;
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/**
 * Returns a YouTube thumbnail URL for a given YouTube link, or null if not a YouTube URL.
 */
export function getYouTubeThumbnailUrl(
  rawUrl?: string,
  quality: 'maxresdefault' | 'hqdefault' = 'hqdefault'
): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}
