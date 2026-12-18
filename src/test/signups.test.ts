import { afterEach, describe, expect, it, vi } from "vitest";
import { audienceSchema, countWords, filmmakerSchema } from "@/lib/signups";
import { saveAudience, saveFilmmaker } from "@/lib/signups.server";

const validSubmission = {
  name: "Asha Das",
  phone: "+91 98765 43210",
  email: "asha@example.com",
  state: "Assam",
  country: "India",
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
  it("accepts a complete film submission with optional password and trailer left blank", () => {
    expect(filmmakerSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("validates screenerLink, trailerLink, category, duration, year, and declaration", () => {
    expect(
      filmmakerSchema.safeParse({
        ...validSubmission,
        screenerPassword: "secret",
        trailerLink: "https://youtube.com/watch?v=dQw4w9WgXcQ",
      }).success,
    ).toBe(true);

    expect(
      filmmakerSchema.safeParse({ ...validSubmission, screenerLink: "not a link" }).success,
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
    expect(filmmakerSchema.safeParse({ ...validSubmission, completionYear: 1800 }).success).toBe(
      false,
    );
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
            detail: [{ loc: ["body", "screener_link"], msg: "invalid screener URL" }],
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
          name: "Asha Das",
          phone_number: "+91 98765 43210",
          email: "asha@example.com",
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
          declaration_accepted: true,
        }),
      }),
    );

    const errResult = await saveFilmmaker(validSubmission);
    expect(errResult).toEqual({
      ok: false,
      error: "invalid screener URL",
      fieldErrors: { screenerLink: "invalid screener URL" },
    });
  });
});
