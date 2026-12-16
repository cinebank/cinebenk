// Films shown in the curated collection are configured in src/data/films.json.
// Place poster images in public/posters/ and set `poster` to the filename
// (e.g. "baghjan.jpg"), path ("/posters/..."), or full URL, plus `trailerUrl`
// to a YouTube link to enable the in-page trailer popup.
import filmsData from "@/data/films.json";

export type FilmConfig = {
  title: string;
  filmmaker: string;
  poster?: string;
  trailerUrl?: string;
};

export type Film = {
  title: string;
  filmmaker: string;
  poster?: string;
  trailerUrl?: string;
  trailerEmbedUrl?: string;
};

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

export function toYouTubeEmbedUrl(rawUrl: string | undefined): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  if (YOUTUBE_ID_RE.test(trimmed)) {
    return `https://www.youtube.com/embed/${trimmed}?autoplay=1&rel=0`;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
  } catch {
    return undefined;
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  let videoId: string | null = null;

  if (host === "youtu.be") {
    videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    if (parsed.pathname === "/watch") {
      videoId = parsed.searchParams.get("v");
    } else {
      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        segments[0] === "embed" ||
        segments[0] === "shorts" ||
        segments[0] === "live" ||
        segments[0] === "v"
      ) {
        videoId = segments[1] ?? null;
      }
    }
  }

  if (!videoId || !YOUTUBE_ID_RE.test(videoId)) return undefined;
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

function resolvePosterUrl(rawPoster: string | undefined): string | undefined {
  const trimmed = rawPoster?.trim();
  if (!trimmed) return undefined;
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }
  const filename = trimmed.split("/").pop() ?? trimmed;
  return `/posters/${filename}`;
}

const released: Film[] = (filmsData as FilmConfig[]).map((item) => {
  const poster = resolvePosterUrl(item.poster);
  const trailerUrl = item.trailerUrl?.trim() || undefined;
  const trailerEmbedUrl = toYouTubeEmbedUrl(trailerUrl);
  return {
    title: item.title,
    filmmaker: item.filmmaker,
    ...(poster ? { poster } : {}),
    ...(trailerUrl ? { trailerUrl } : {}),
    ...(trailerEmbedUrl ? { trailerEmbedUrl } : {}),
  };
});

const total = 16;

export const films: Film[] = [
  ...released,
  ...Array.from({ length: Math.max(0, total - released.length) }, (_, index) => ({
    title: `Film Title ${String(released.length + index + 1).padStart(2, "0")}`,
    filmmaker: "Filmmaker name",
  })),
];
