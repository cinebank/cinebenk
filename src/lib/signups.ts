import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your name").max(150, "Name is too long");
const email = z.string().trim().toLowerCase().email("Please enter a valid email").max(200);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid phone number")
  .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number");

// Hidden field a person leaves empty; bots fill it.
const trap = z.string().max(200).optional();

export const filmmakerSchema = z.object({
  name,
  email,
  phone,
  // Optional: an empty value is stored as null on the backend.
  profileLink: z
    .string()
    .trim()
    .max(500, "Link is too long")
    .refine((v) => v === "" || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v), {
      message: "Please enter a valid link",
    })
    .optional(),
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
