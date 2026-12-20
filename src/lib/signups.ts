import { z } from "zod";

export const FILM_CATEGORIES = [
  "Feature Film",
  "Short Film",
  "Documentary",
  "Animation",
] as const;

export type FilmCategory = (typeof FILM_CATEGORIES)[number];

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getMaxCompletionYear(): number {
  return new Date().getFullYear() + 2;
}

const linkPattern = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#]\S*)?$/i;

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name")
  .max(150, "Name is too long");

const email = z
  .string()
  .trim()
  .toLowerCase()
  .email("Please enter a valid email address")
  .max(200);

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid mobile number")
  .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid mobile number");

const countryCode = z
  .string()
  .trim()
  .min(1, "Please select a country code")
  .max(10, "Country code is too long")
  .default("+91");

const mobileNumber = z
  .string()
  .trim()
  .min(5, "Please enter a valid mobile number")
  .max(25, "Mobile number is too long")
  .regex(/^\+?[\d\s()-]{5,25}$/, "Please enter a valid mobile number")
  .refine((v) => v.replace(/\D/g, "").length >= 5, "Please enter a valid mobile number");

// Hidden field a person leaves empty; bots fill it.
const trap = z.string().max(200).optional();

export const filmmakerSchema = z.object({
  name,
  countryCode,
  phone: mobileNumber,
  email,
  state: z
    .string()
    .trim()
    .min(2, "Please enter your state or province")
    .max(120, "State / Province is too long"),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country")
    .max(120, "Country name is too long"),
  profileLink: z
    .string()
    .trim()
    .max(500, "Profile link is too long")
    .refine((v) => v === "" || linkPattern.test(v), "Please enter a valid profile link")
    .optional(),
  filmTitle: z
    .string()
    .trim()
    .min(1, "Please enter the film title")
    .max(255, "Film title is too long"),
  directorName: z
    .string()
    .trim()
    .min(2, "Please enter the director's name")
    .max(150, "Director's name is too long"),
  producerName: z
    .string()
    .trim()
    .min(2, "Please enter the producer's name or production house")
    .max(200, "Producer / production house name is too long"),
  filmCategory: z.enum(FILM_CATEGORIES, {
    message: "Please select a film category",
  }),
  durationMinutes: z.coerce
    .number({ message: "Please enter duration in minutes" })
    .int("Duration must be a whole number of minutes")
    .min(1, "Duration must be at least 1 minute")
    .max(1000, "Duration must be 1000 minutes or less"),
  language: z
    .string()
    .trim()
    .min(2, "Please enter the film language")
    .max(100, "Language is too long"),
  genre: z
    .string()
    .trim()
    .min(2, "Please enter the film genre")
    .max(150, "Genre is too long"),
  completionYear: z.coerce
    .number({ message: "Please enter the year of completion" })
    .int("Year must be a whole number")
    .min(1900, "Please enter a valid year")
    .refine((year) => year <= getMaxCompletionYear(), {
      error: () => `Year cannot be later than ${getMaxCompletionYear()}`,
    }),
  screenerLink: z
    .string()
    .trim()
    .min(5, "Please provide a valid private or unlisted screener link")
    .max(500, "Link is too long")
    .refine((v) => linkPattern.test(v), "Please enter a valid screener link"),
  // Screener lock password supplied by the filmmaker — no password validation rules.
  screenerPassword: z.string().optional(),
  trailerLink: z
    .string()
    .trim()
    .max(500, "Link is too long")
    .refine((v) => v === "" || linkPattern.test(v), "Please enter a valid trailer link")
    .optional(),
  synopsis: z
    .string()
    .trim()
    .min(10, "Please enter a synopsis (at least 10 characters)")
    .refine((v) => countWords(v) <= 300, "Film synopsis must be 300 words or fewer"),
  declaration: z
    .boolean()
    .refine((v) => v === true, "Please confirm the declaration before submitting"),
  trap,
});

export const audienceSchema = z.object({
  name,
  mobile: phone,
  email,
  trap,
});

export type FilmmakerInput = z.infer<typeof filmmakerSchema>;
export type AudienceInput = z.infer<typeof audienceSchema>;
