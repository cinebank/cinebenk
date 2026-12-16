import { afterEach, describe, expect, it, vi } from "vitest";
import { audienceSchema, filmmakerSchema } from "@/lib/signups";
import { saveAudience, saveFilmmaker } from "@/lib/signups.server";

const filmmaker = { name: "Asha Das", email: "asha@example.com", phone: "+91 98765 43210" };

describe("filmmaker registration", () => {
  it("accepts name, email and phone without a profile link", () => {
    expect(filmmakerSchema.safeParse(filmmaker).success).toBe(true);
    expect(filmmakerSchema.safeParse({ ...filmmaker, profileLink: "" }).success).toBe(true);
  });

  it("accepts a profile link and rejects one that is not a link", () => {
    expect(
      filmmakerSchema.safeParse({ ...filmmaker, profileLink: "imdb.com/name/nm123" }).success,
    ).toBe(true);
    expect(filmmakerSchema.safeParse({ ...filmmaker, profileLink: "not a link" }).success).toBe(
      false,
    );
  });

  it("requires name, email and phone", () => {
    expect(filmmakerSchema.safeParse({ ...filmmaker, name: "" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...filmmaker, email: "asha" }).success).toBe(false);
    expect(filmmakerSchema.safeParse({ ...filmmaker, phone: "" }).success).toBe(false);
  });
});

describe("audience early access", () => {
  const viewer = { name: "Rahul", mobile: "9876543210", email: "rahul@example.com" };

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
      mobile: "9876543210",
      email: "rahul@example.com",
    });

    expect(result).toEqual({ ok: true, id: 1 });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.cinebenk.com/api/audience",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          name: "Rahul",
          mobile_number: "9876543210",
          email: "rahul@example.com",
        }),
      }),
    );
  });

  it("posts filmmaker signup payload to /api/filmmakers and handles API errors", async () => {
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
            detail: [{ loc: ["body", "email"], msg: "value is not a valid email" }],
          }),
          {
            status: 422,
            headers: { "Content-Type": "application/json" },
          },
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    const okResult = await saveFilmmaker({
      name: "Asha Das",
      phone: "+91 98765 43210",
      email: "asha@example.com",
      profileLink: "",
    });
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
          profile_link: null,
        }),
      }),
    );

    const errResult = await saveFilmmaker({
      name: "Asha Das",
      phone: "+91 98765 43210",
      email: "asha@example.com",
    });
    expect(errResult).toEqual({
      ok: false,
      error: "value is not a valid email",
      fieldErrors: { email: "value is not a valid email" },
    });
  });
});
