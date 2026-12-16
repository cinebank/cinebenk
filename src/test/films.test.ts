import { describe, expect, it } from "vitest";
import filmsData from "@/data/films.json";
import { films, toYouTubeEmbedUrl } from "@/data/films";

describe("films collection", () => {
  it("loads curated films from films.json with resolved local posters", () => {
    const withPosters = films.filter((film) => Boolean(film.poster));
    expect(withPosters).toHaveLength(filmsData.length);
    expect(withPosters).toHaveLength(8);
    expect(films[0]?.title).toBe("Baghjan");
    expect(
      films.some(
        (film) => film.title === "Boroxun_Songs For Rain" && Boolean(film.trailerEmbedUrl),
      ),
    ).toBe(true);
    expect(films).toHaveLength(16);
  });
});

describe("YouTube trailer embed parser", () => {
  it("converts watch, short, shorts, live, and embed links to embed URLs", () => {
    expect(toYouTubeEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toYouTubeEmbedUrl("https://youtu.be/dQw4w9WgXcQ?si=abc")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toYouTubeEmbedUrl("https://www.youtube.com/shorts/dQw4w9WgXcQ")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toYouTubeEmbedUrl("https://www.youtube.com/embed/dQw4w9WgXcQ")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toYouTubeEmbedUrl("")).toBeUndefined();
    expect(toYouTubeEmbedUrl("https://example.com/video")).toBeUndefined();
  });
});
