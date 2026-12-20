import { afterEach, describe, expect, it, vi } from "vitest";
import {
  audienceSchema,
  countWords,
  filmmakerSchema,
  getMaxCompletionYear,
} from "@/lib/signups";
import { saveAudience, saveFilmmaker } from "@/lib/signups.server";

const validSubmission = {
  name: "Asha Das",
  countryCode: "+91",
  phone: "98765 43210",
  email: "asha@example.com",
  state: "Assam",
  country: "India",
  profileLink: "",
  filmTitle: "River Tales",
  directorName: "Asha Das",
  producerName: "Brahmaputra Studios",
  filmCategory: "Feature Film" as const,
  durationMinutes: 108,
  language: "Assamese",
  genre: "Drama",
  completionYear: 2026,
  screenerLink: "https://vimeo.com/123456789",
  screenerPassword: "",
  trailerLink: "",
  synopsis: "A quiet river town navigates change as two siblings reunite after a decade.",
  declaration: true,
};

describe("film submission validation", () => {
  it("accepts a complete film submission with optional profile link, password and trailer left blank", () => {
    expect(filmmakerSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("validates profileLink, screenerLink, trailerLink, category, duration, year, language, and declaration", () => {
    const maxYear = getMaxCompletionYear();

    expect(
      filmmakerSchema.safeParse({
        ...validSubmission,
        profileLink: "https://imdb.com/name/nm1234567",
        screenerPassword: "a",
        trailerLink: "https://youtube.com/watch?v=dQw4w9WgXcQ",
        durationMinutes: 1000,
        completionYear: maxYear,
      }).success,
    ).toBe(true);

    // Does not impose password rules or alter whitespace on screenerPassword
    const withPassword = filmmakerSchema.safeParse({
      ...validSubmission,
      screenerPassword: "  pass with spaces  ",
    });
    expect(withPassword.success).toBe(true);
    if (withPassword.success) {
      expect(withPassword.data.screenerPassword).toBe("  pass with spaces  ");
    }

    expect(
      filmmakerSchema.safeParse({ ...validSubmission, profileLink: "not a link" }).success,
    ).toBe(false);
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, screenerLink: "not a link" }).success,
    ).toBe(false);
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, screenerLink: "a.co" }).success,
    ).toBe(false);
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, trailerLink: "bad link" }).success,
    ).toBe(false);
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, filmCategory: "Music Video" }).success,
    ).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, durationMinutes: 0 }).success).toBe(
      false,
    );
    expect(filmmakerSchema.safeParse({ ...validSubmission, durationMinutes: 1001 }).success).toBe(
      false,
    );
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, language: "a".repeat(101) }).success,
    ).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, completionYear: 1800 }).success).toBe(
      false,
    );
    expect(
      filmmakerSchema.safeParse({ ...validSubmission, completionYear: maxYear + 1 }).success,
    ).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, declaration: false }).success).toBe(false);
  });

  it("enforces the 300-word maximum on film synopsis", () => {
    const withinLimit = Array.from({ length: 300 }, (_, i) => `word${i}`).join(" ");
    const overLimit = Array.from({ length: 301 }, (_, i) => `word${i}`).join(" ");

    expect(countWords(withinLimit)).toBe(300);
    expect(filmmakerSchema.safeParse({ ...validSubmission, synopsis: withinLimit }).success).toBe(
      true,
    );
    expect(filmmakerSchema.safeParse({ ...validSubmission, synopsis: overLimit }).success).toBe(
      false,
    );
  });

  it("requires personal and film metadata fields", () => {
    expect(filmmakerSchema.safeParse({ ...validSubmission, name: "" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, email: "asha" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, phone: "" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, state: "" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, country: "" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...validSubmission, filmTitle: "" }).success).toBe(false);
  });
});

describe("audience early access", () => {
  const viewer = { name: "Rahul", mobile: "+91 9876543210", email: "rahul@example.com" };

  it("accepts name, mobile number and email", () => {
    expect(audienceSchema.safeParse(viewer).success).toBe(true);
  });

  it("requires all three fields", () => {
    expect(audienceSchema.safeParse({ ...viewer, name: "" }).success).toBe(false);
    expect(audienceSchema.safeParse({ ...viewer, mobile: "abc" }).success).toBe(false);
    expect(audienceSchema.safeParse({ ...viewer, email: "" }).success).toBe(false);
  });
});

describe("custom API submission", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("posts audience signup payload to /api/audience", async () => {
    vi.stubEnv("API_BASE_URL", "https://api.cinebenk.com");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: 1 }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await saveAudience({
      name: "Rahul",
      mobile: "+91 9876543210",
      email: "rahul@example.com",
    });

    expect(result).toEqual({ ok: true, id: 1 });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.cinebenk.com/api/audience",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          name: "Rahul",
          mobile_number: "+91 9876543210",
          email: "rahul@example.com",
        }),
      }),
    );
  });

  it("posts film submission payload to /api/filmmakers and maps API validation errors", async () => {
    vi.stubEnv("API_BASE_URL", "https://api.cinebenk.com");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: 2 }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            detail: [
              { loc: ["body", "full_name"], msg: "invalid name" },
              { loc: ["body", "mobile_number"], msg: "invalid mobile" },
              { loc: ["body", "profile_link"], msg: "invalid profile link" },
              { loc: ["body", "screener_link"], msg: "invalid screener URL" },
              { loc: ["body", "rights_confirmed"], msg: "must confirm rights" },
            ],
          }),
          {
            status: 422,
            headers: { "Content-Type": "application/json" },
          },
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    const okResult = await saveFilmmaker(validSubmission);
    expect(okResult).toEqual({ ok: true, id: 2 });
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      "https://api.cinebenk.com/api/filmmakers",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          full_name: "Asha Das",
          email: "asha@example.com",
          country_code: "+91",
          mobile_number: "98765 43210",
          state_province: "Assam",
          country: "India",
          film_title: "River Tales",
          director_name: "Asha Das",
          producer_name: "Brahmaputra Studios",
          film_category: "Feature Film",
          duration_minutes: 108,
          language: "Assamese",
          genre: "Drama",
          year_of_completion: 2026,
          screener_link: "https://vimeo.com/123456789",
          screener_password: null,
          trailer_link: null,
          synopsis: validSubmission.synopsis,
          rights_confirmed: true,
          profile_link: null,
        }),
      }),
    );

    const errResult = await saveFilmmaker(validSubmission);
    expect(errResult).toEqual({
      ok: false,
      error:
        "invalid name; invalid mobile; invalid profile link; invalid screener URL; must confirm rights",
      fieldErrors: {
        name: "invalid name",
        phone: "invalid mobile",
        profileLink: "invalid profile link",
        screenerLink: "invalid screener URL",
        declaration: "must confirm rights",
      },
    });
  });
});
