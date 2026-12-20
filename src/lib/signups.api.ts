import type { AudienceInput, FilmCategory, FilmmakerInput } from "./signups";

export type AudienceCreate = {
  name: string;
  mobile_number: string;
  email: string;
};

export type AudienceResponse = AudienceCreate & {
  id: number;
  created_at: string | null;
};

export type FilmmakerCreate = {
  full_name: string;
  email: string;
  country_code: string;
  mobile_number: string;
  state_province: string;
  country: string;
  film_title: string;
  director_name: string;
  producer_name: string;
  film_category: FilmCategory;
  duration_minutes: number;
  language: string;
  genre: string;
  year_of_completion: number;
  screener_link: string;
  screener_password: string | null;
  trailer_link: string | null;
  synopsis: string;
  rights_confirmed: boolean;
  profile_link: string | null;
};

export type FilmmakerResponse = {
  id: number;
  name: string;
  email: string;
  country_code: string;
  phone_number: string;
  state_province: string;
  country: string;
  film_title: string;
  director_name: string;
  producer_name: string;
  film_category: FilmCategory;
  duration_minutes: number;
  language: string;
  genre: string;
  year_of_completion: number;
  screener_link: string;
  screener_password: string | null;
  trailer_link: string | null;
  synopsis: string;
  rights_confirmed: boolean;
  profile_link: string | null;
  created_at: string | null;
};

type ValidationErrorItem = {
  loc?: Array<string | number>;
  msg?: string;
  type?: string;
};

export type SignupResult =
  { ok: true; id?: number } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const DEFAULT_API_BASE_URL = "https://api.cinebenk.com";

const apiFieldToFormField: Record<string, string> = {
  name: "name",
  full_name: "name",
  country_code: "phone",
  mobile_number: "phone",
  email: "email",
  state_province: "state",
  country: "country",
  profile_link: "profileLink",
  film_title: "filmTitle",
  director_name: "directorName",
  producer_name: "producerName",
  film_category: "filmCategory",
  duration_minutes: "durationMinutes",
  language: "language",
  genre: "genre",
  year_of_completion: "completionYear",
  screener_link: "screenerLink",
  screener_password: "screenerPassword",
  trailer_link: "trailerLink",
  synopsis: "synopsis",
  rights_confirmed: "declaration",
};

export function getApiBaseUrl(): string {
  const serverEnv =
    typeof process !== "undefined"
      ? process.env["API_BASE_URL"] || process.env["VITE_API_BASE_URL"]
      : undefined;
  const raw = serverEnv || import.meta.env["VITE_API_BASE_URL"] || DEFAULT_API_BASE_URL;
  return raw.replace(/\/+$/, "");
}

function parseApiError(
  status: number,
  body: unknown,
): { error: string; fieldErrors?: Record<string, string> } {
  if (body && typeof body === "object" && "detail" in body) {
    const detail = (body as { detail: unknown }).detail;
    if (typeof detail === "string") return { error: detail };
    if (Array.isArray(detail)) {
      const fieldErrors: Record<string, string> = {};
      const messages: string[] = [];
      for (const rawItem of detail) {
        const item = rawItem as ValidationErrorItem;
        const msg = typeof item?.msg === "string" ? item.msg : "";
        if (msg) messages.push(msg);
        const lastLoc = Array.isArray(item?.loc) ? item.loc[item.loc.length - 1] : undefined;
        const mappedField = typeof lastLoc === "string" ? apiFieldToFormField[lastLoc] : undefined;
        if (mappedField && msg && fieldErrors[mappedField] === undefined) {
          fieldErrors[mappedField] = msg;
        }
      }
      if (messages.length > 0) {
        return Object.keys(fieldErrors).length > 0
          ? { error: messages.join("; "), fieldErrors }
          : { error: messages.join("; ") };
      }
    }
  }
  return { error: `API responded with status ${status}` };
}

async function postSubmission<TBody extends AudienceCreate | FilmmakerCreate>(
  path: "/api/audience" | "/api/filmmakers",
  body: TBody,
  trap: string | undefined,
): Promise<SignupResult> {
  if (trap) return { ok: true };

  const url = `${getApiBaseUrl()}${path}`;
  console.info(`[signups] POST ${url}`);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      let parsedBody: unknown;
      try {
        parsedBody = await response.json();
      } catch {
        parsedBody = undefined;
      }
      const parsedError = parseApiError(response.status, parsedBody);
      console.error(
        `[signups] POST ${url} failed (${response.status})`,
        parsedBody ?? parsedError.error,
      );
      return { ok: false, ...parsedError };
    }

    const created = (await response.json()) as Partial<AudienceResponse | FilmmakerResponse>;
    console.info(`[signups] POST ${url} succeeded`, { id: created.id });
    return typeof created.id === "number" ? { ok: true, id: created.id } : { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[signups] POST ${url} request error`, error);
    return { ok: false, error: message };
  }
}

export async function submitFilmmakerSignup(data: FilmmakerInput): Promise<SignupResult> {
  return postSubmission(
    "/api/filmmakers",
    {
      full_name: data.name,
      email: data.email,
      country_code: data.countryCode,
      mobile_number: data.phone,
      state_province: data.state,
      country: data.country,
      film_title: data.filmTitle,
      director_name: data.directorName,
      producer_name: data.producerName,
      film_category: data.filmCategory,
      duration_minutes: data.durationMinutes,
      language: data.language,
      genre: data.genre,
      year_of_completion: data.completionYear,
      screener_link: data.screenerLink,
      screener_password: data.screenerPassword ? data.screenerPassword : null,
      trailer_link: data.trailerLink ? data.trailerLink : null,
      synopsis: data.synopsis,
      rights_confirmed: data.declaration,
      profile_link: data.profileLink ? data.profileLink : null,
    },
    data.trap,
  );
}

export async function submitAudienceSignup(data: AudienceInput): Promise<SignupResult> {
  return postSubmission(
    "/api/audience",
    {
      name: data.name,
      mobile_number: data.mobile,
      email: data.email,
    },
    data.trap,
  );
}
