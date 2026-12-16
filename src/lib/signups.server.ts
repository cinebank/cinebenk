import type { AudienceInput, FilmmakerInput } from "./signups";
import { submitAudienceSignup, submitFilmmakerSignup, type SignupResult } from "./signups.api";

export type { SignupResult };

export async function saveFilmmaker(data: FilmmakerInput): Promise<SignupResult> {
  return submitFilmmakerSignup(data);
}

export async function saveAudience(data: AudienceInput): Promise<SignupResult> {
  return submitAudienceSignup(data);
}
