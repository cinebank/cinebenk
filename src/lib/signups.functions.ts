import { createServerFn } from "@tanstack/react-start";
import { audienceSchema, filmmakerSchema } from "./signups";
import { saveAudience, saveFilmmaker } from "./signups.server";

export const registerFilmmaker = createServerFn({ method: "POST" })
  .inputValidator((d) => filmmakerSchema.parse(d))
  .handler(async ({ data }) => saveFilmmaker(data));

export const requestEarlyAccess = createServerFn({ method: "POST" })
  .inputValidator((d) => audienceSchema.parse(d))
  .handler(async ({ data }) => saveAudience(data));
