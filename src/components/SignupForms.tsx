import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Clapperboard } from "lucide-react";
import type { CountryCode } from "libphonenumber-js";
import type { z } from "zod";

import { CountryCodePicker } from "@/components/CountryCodePicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  audienceSchema,
  countWords,
  FILM_CATEGORIES,
  filmmakerSchema,
  getMaxCompletionYear,
  type AudienceInput,
  type FilmCategory,
  type FilmmakerInput,
} from "@/lib/signups";
import {
  submitAudienceSignup,
  submitFilmmakerSignup,
  type SignupResult,
} from "@/lib/signups.api";
import { registerFilmmaker, requestEarlyAccess } from "@/lib/signups.functions";

type FieldKey = keyof Omit<FilmmakerInput, "trap" | "countryCode">;
type Errors = Partial<Record<FieldKey, string>>;
type AudienceFieldKey = "name" | "phone" | "email";
type AudienceErrors = Partial<Record<AudienceFieldKey, string>>;

export const SUBMISSION_GUIDELINES = [
  "Feature films, short films, documentaries and animated films are welcome.",
  "Films in all languages are accepted.",
  "Films in languages other than English should preferably include English subtitles.",
  "Provide a working, private or unlisted screener link.",
  "Include the screening password, if applicable.",
  "The submitter must hold the necessary rights or authorization to submit the film.",
  "Submission does not guarantee selection or distribution.",
  "Our curation team will review your submission and contact you if your film is shortlisted.",
] as const;

function formatPhoneWithCountryCode(countryCode: string, rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("+")) return trimmed;
  return `${countryCode} ${trimmed}`;
}

function fieldErrors<T extends string>(
  error: z.ZodError,
  aliasMap?: Record<string, T>,
): Partial<Record<T, string>> {
  const out: Partial<Record<T, string>> = {};
  for (const issue of error.issues) {
    const rawKey = issue.path[0];
    if (typeof rawKey === "string" && rawKey !== "trap") {
      const key = (aliasMap?.[rawKey] ?? rawKey) as T;
      if (out[key] === undefined) out[key] = issue.message;
    }
  }
  return out;
}

function mapServerFieldErrors<T extends string>(raw: Record<string, string>): Partial<Record<T, string>> {
  const out: Partial<Record<T, string>> = {};
  for (const [key, msg] of Object.entries(raw)) {
    if (key !== "trap") out[key as T] = msg;
  }
  return out;
}

function canUseDirectCorsFallback(): boolean {
  if (typeof window === "undefined") return false;
  const { hostname } = window.location;
  return hostname !== "localhost" && hostname !== "127.0.0.1";
}

async function submitWithFallback<T>(
  serverCall: (input: { data: T }) => Promise<SignupResult>,
  directCall: (data: T) => Promise<SignupResult>,
  input: { data: T },
  label: string,
): Promise<SignupResult> {
  try {
    return await serverCall(input);
  } catch (error) {
    if (canUseDirectCorsFallback()) {
      console.warn(`[${label}] serverFn unavailable, falling back to direct API`);
      return directCall(input.data);
    }
    throw error;
  }
}

function fieldAria<T extends string>(prefix: string, key: T, error: string | undefined) {
  return {
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? `${prefix}-${key}-error` : undefined,
  };
}

function FormField({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean | undefined;
  hint?: ReactNode | undefined;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={id} className="text-[13px] font-medium text-foreground/90">
          {label}
          {optional ? (
            <span className="font-normal text-muted-foreground"> (Optional)</span>
          ) : null}
        </Label>
        {hint}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Dedicated film submission form for independent filmmakers. */
export function FilmSubmissionForm() {
  const sendFilmmaker = useServerFn(registerFilmmaker);
  const [errors, setErrors] = useState<Errors>({});
  const [countryIso, setCountryIso] = useState<CountryCode>("IN");
  const [filmCategory, setFilmCategory] = useState<FilmCategory | "">("");
  const [synopsisWords, setSynopsisWords] = useState(0);
  const [declaration, setDeclaration] = useState(false);

  const mutation = useMutation({
    mutationFn: (input: { data: FilmmakerInput }) =>
      submitWithFallback(sendFilmmaker, submitFilmmakerSignup, input, "FilmSubmission"),
    onSuccess: (result) => {
      if (result.ok) {
        setErrors({});
        console.info("[FilmSubmission] submission saved", result.id ? { id: result.id } : "");
      } else {
        if (result.fieldErrors) setErrors(mapServerFieldErrors<FieldKey>(result.fieldErrors));
        console.error("[FilmSubmission] submission failed:", result.error);
      }
    },
    onError: (error) => {
      console.error("[FilmSubmission] request error:", error);
    },
  });

  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const clearError = (key: FieldKey) => {
    setErrors((prev) => {
      if (prev[key] === undefined) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry : "";
    };

    const parsed = filmmakerSchema.safeParse({
      name: value("name"),
      countryCode: value("countryCode") || "+91",
      phone: value("phone"),
      email: value("email"),
      state: value("state"),
      country: value("country"),
      profileLink: value("profileLink"),
      filmTitle: value("filmTitle"),
      directorName: value("directorName"),
      producerName: value("producerName"),
      filmCategory: filmCategory || undefined,
      durationMinutes: value("durationMinutes"),
      language: value("language"),
      genre: value("genre"),
      completionYear: value("completionYear"),
      screenerLink: value("screenerLink"),
      screenerPassword: value("screenerPassword"),
      trailerLink: value("trailerLink"),
      synopsis: value("synopsis"),
      declaration,
      trap: value("trap"),
    });

    if (!parsed.success) {
      const nextErrors = fieldErrors<FieldKey>(parsed.error, { countryCode: "phone" });
      console.warn("[FilmSubmission] validation failed:", nextErrors);
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        const el = document.getElementById(`submit-${firstKey}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    console.info("[FilmSubmission] submitting...");
    mutation.mutate({ data: parsed.data });
  }

  function handleReset() {
    mutation.reset();
    setErrors({});
    setFilmCategory("");
    setSynopsisWords(0);
    setDeclaration(false);
  }

  const inputClass = "h-11 border-border-strong bg-background/60 focus-visible:ring-primary";

  return (
    <div className="cb-submit-form-card relative overflow-hidden rounded-[20px] border border-border-strong bg-card p-6 sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-28 size-72 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative">
        {done ? (
          <div role="status" className="rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
            <CheckCircle2 className="size-9 text-primary-glow" aria-hidden />
            <h3 className="mt-4 text-xl font-bold text-foreground">Submission Received</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-soft">
              Thank you for submitting your film to Cinebenk. Our curation team will review your
              submission and get in touch if your film is shortlisted.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="mt-6 border-border-strong bg-transparent hover:bg-background/60"
            >
              Submit another film
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* Personal Information */}
            <fieldset className="space-y-4">
              <legend className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-primary-glow uppercase">
                <span className="inline-block h-px w-5 bg-primary" aria-hidden />
                Personal Information
              </legend>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="submit-name" label="Full Name" error={errors.name}>
                  <Input
                    id="submit-name"
                    name="name"
                    type="text"
                    maxLength={150}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    onChange={() => clearError("name")}
                    {...fieldAria("submit", "name", errors.name)}
                    className={inputClass}
                  />
                </FormField>

                <FormField id="submit-email" label="Email Address" error={errors.email}>
                  <Input
                    id="submit-email"
                    name="email"
                    type="email"
                    maxLength={200}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    onChange={() => clearError("email")}
                    {...fieldAria("submit", "email", errors.email)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <FormField
                id="submit-phone"
                label="Mobile Number (with country code)"
                error={errors.phone}
              >
                <div className="flex gap-2">
                  <CountryCodePicker
                    value={countryIso}
                    onChange={(iso) => {
                      setCountryIso(iso);
                      clearError("phone");
                    }}
                  />
                  <Input
                    id="submit-phone"
                    name="phone"
                    type="tel"
                    maxLength={25}
                    placeholder="98765 43210"
                    autoComplete="tel-national"
                    required
                    onChange={() => clearError("phone")}
                    {...fieldAria("submit", "phone", errors.phone)}
                    className={inputClass}
                  />
                </div>
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="submit-state" label="State / Province" error={errors.state}>
                  <Input
                    id="submit-state"
                    name="state"
                    type="text"
                    maxLength={120}
                    placeholder="e.g. Maharashtra, California"
                    autoComplete="address-level1"
                    required
                    onChange={() => clearError("state")}
                    {...fieldAria("submit", "state", errors.state)}
                    className={inputClass}
                  />
                </FormField>

                <FormField id="submit-country" label="Country" error={errors.country}>
                  <Input
                    id="submit-country"
                    name="country"
                    type="text"
                    maxLength={120}
                    placeholder="e.g. India, United States"
                    autoComplete="country-name"
                    required
                    onChange={() => clearError("country")}
                    {...fieldAria("submit", "country", errors.country)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <FormField id="submit-profileLink" label="Profile Link" optional error={errors.profileLink}>
                <Input
                  id="submit-profileLink"
                  name="profileLink"
                  type="url"
                  maxLength={500}
                  placeholder="Personal website, IMDb, portfolio, or social profile URL"
                  autoComplete="url"
                  onChange={() => clearError("profileLink")}
                  {...fieldAria("submit", "profileLink", errors.profileLink)}
                  className={inputClass}
                />
              </FormField>
            </fieldset>

            {/* Film Information */}
            <fieldset className="space-y-4 border-t border-border pt-7">
              <legend className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-primary-glow uppercase">
                <span className="inline-block h-px w-5 bg-primary" aria-hidden />
                Film Information
              </legend>

              <FormField id="submit-filmTitle" label="Film Title" error={errors.filmTitle}>
                <Input
                  id="submit-filmTitle"
                  name="filmTitle"
                  type="text"
                  maxLength={255}
                  placeholder="Enter the title of your film"
                  required
                  onChange={() => clearError("filmTitle")}
                  {...fieldAria("submit", "filmTitle", errors.filmTitle)}
                  className={inputClass}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="submit-directorName"
                  label="Director's Name"
                  error={errors.directorName}
                >
                  <Input
                    id="submit-directorName"
                    name="directorName"
                    type="text"
                    maxLength={150}
                    placeholder="Full name of director"
                    required
                    onChange={() => clearError("directorName")}
                    {...fieldAria("submit", "directorName", errors.directorName)}
                    className={inputClass}
                  />
                </FormField>

                <FormField
                  id="submit-producerName"
                  label="Producer's Name / Production House"
                  error={errors.producerName}
                >
                  <Input
                    id="submit-producerName"
                    name="producerName"
                    type="text"
                    maxLength={200}
                    placeholder="Producer or banner name"
                    required
                    onChange={() => clearError("producerName")}
                    {...fieldAria("submit", "producerName", errors.producerName)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="submit-filmCategory"
                  label="Film Category"
                  error={errors.filmCategory}
                >
                  <Select
                    value={filmCategory}
                    onValueChange={(val) => {
                      setFilmCategory(val as FilmCategory);
                      clearError("filmCategory");
                    }}
                  >
                    <SelectTrigger
                      id="submit-filmCategory"
                      {...fieldAria("submit", "filmCategory", errors.filmCategory)}
                      className="h-11 border-border-strong bg-background/60 focus:ring-primary"
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-card text-card-foreground">
                      {FILM_CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category} className="cursor-pointer">
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField
                  id="submit-durationMinutes"
                  label="Duration (in minutes)"
                  error={errors.durationMinutes}
                >
                  <Input
                    id="submit-durationMinutes"
                    name="durationMinutes"
                    type="number"
                    min={1}
                    max={1000}
                    step={1}
                    placeholder="e.g. 95"
                    required
                    onChange={() => clearError("durationMinutes")}
                    {...fieldAria("submit", "durationMinutes", errors.durationMinutes)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField id="submit-language" label="Language" error={errors.language}>
                  <Input
                    id="submit-language"
                    name="language"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. Assamese, Hindi"
                    required
                    onChange={() => clearError("language")}
                    {...fieldAria("submit", "language", errors.language)}
                    className={inputClass}
                  />
                </FormField>

                <FormField id="submit-genre" label="Genre" error={errors.genre}>
                  <Input
                    id="submit-genre"
                    name="genre"
                    type="text"
                    maxLength={150}
                    placeholder="e.g. Drama, Thriller"
                    required
                    onChange={() => clearError("genre")}
                    {...fieldAria("submit", "genre", errors.genre)}
                    className={inputClass}
                  />
                </FormField>

                <FormField
                  id="submit-completionYear"
                  label="Year of Completion"
                  error={errors.completionYear}
                >
                  <Input
                    id="submit-completionYear"
                    name="completionYear"
                    type="number"
                    min={1900}
                    max={getMaxCompletionYear()}
                    step={1}
                    placeholder="e.g. 2026"
                    required
                    onChange={() => clearError("completionYear")}
                    {...fieldAria("submit", "completionYear", errors.completionYear)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="submit-screenerLink"
                  label="Film Screener Link"
                  error={errors.screenerLink}
                >
                  <Input
                    id="submit-screenerLink"
                    name="screenerLink"
                    type="url"
                    maxLength={500}
                    placeholder="Private or unlisted Vimeo / Drive URL"
                    required
                    onChange={() => clearError("screenerLink")}
                    {...fieldAria("submit", "screenerLink", errors.screenerLink)}
                    className={inputClass}
                  />
                </FormField>

                <FormField
                  id="submit-screenerPassword"
                  label="Screener Password"
                  optional
                  error={errors.screenerPassword}
                >
                  <Input
                    id="submit-screenerPassword"
                    name="screenerPassword"
                    type="text"
                    placeholder="Password, if protected"
                    onChange={() => clearError("screenerPassword")}
                    {...fieldAria("submit", "screenerPassword", errors.screenerPassword)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <FormField
                id="submit-trailerLink"
                label="Film Trailer Link"
                optional
                error={errors.trailerLink}
              >
                <Input
                  id="submit-trailerLink"
                  name="trailerLink"
                  type="url"
                  maxLength={500}
                  placeholder="YouTube or Vimeo trailer URL"
                  onChange={() => clearError("trailerLink")}
                  {...fieldAria("submit", "trailerLink", errors.trailerLink)}
                  className={inputClass}
                />
              </FormField>

              <FormField
                id="submit-synopsis"
                label="Film Synopsis (Maximum 300 words)"
                error={errors.synopsis}
                hint={
                  <span
                    className={`text-xs tabular-nums ${
                      synopsisWords > 300 ? "text-destructive" : "text-muted-foreground"
                    }`}
                  >
                    {synopsisWords} / 300 words
                  </span>
                }
              >
                <Textarea
                  id="submit-synopsis"
                  name="synopsis"
                  rows={4}
                  placeholder="Tell our curation team about your film, its story, and key creative vision..."
                  required
                  onChange={(e) => {
                    setSynopsisWords(countWords(e.target.value));
                    clearError("synopsis");
                  }}
                  {...fieldAria("submit", "synopsis", errors.synopsis)}
                  className="min-h-[112px] border-border-strong bg-background/60 leading-relaxed focus-visible:ring-primary"
                />
              </FormField>
            </fieldset>

            {/* Declaration */}
            <div className="space-y-2 border-t border-border pt-6">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4">
                <Checkbox
                  id="submit-declaration"
                  checked={declaration}
                  onCheckedChange={(checked) => {
                    setDeclaration(checked === true);
                    clearError("declaration");
                  }}
                  {...fieldAria("submit", "declaration", errors.declaration)}
                  className="mt-0.5 border-border-strong data-[state=checked]:border-primary"
                />
                <Label
                  htmlFor="submit-declaration"
                  className="cursor-pointer text-[13.5px] leading-relaxed font-normal text-soft"
                >
                  I confirm that I hold the necessary rights or authorization to submit this film
                  and agree to the submission guidelines and{" "}
                  <Link
                    to="/privacy"
                    className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary-glow"
                  >
                    privacy policy
                  </Link>{" "}
                  of Cinebenk.
                </Label>
              </div>
              {errors.declaration ? (
                <p id="submit-declaration-error" className="text-xs text-destructive">
                  {errors.declaration}
                </p>
              ) : null}
            </div>

            {/* Hidden from people; bots fill it */}
            <input
              name="trap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] size-px opacity-0"
            />

            {failed ? (
              <p role="alert" className="text-sm text-destructive">
                {mutation.data?.ok === false
                  ? mutation.data.error
                  : "Something went wrong and your submission was not saved. Please try again."}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={mutation.isPending}
              className="h-12 w-full gap-2 rounded-[10px] text-[15px] font-bold hover:bg-[var(--primary-hover)]"
            >
              <Clapperboard className="size-4" aria-hidden />
              {mutation.isPending ? "Submitting…" : "Submit Your Film"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

/** Audience early-access beta & insider signup dialog opened from the launch section. */
export function EarlyAccessDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const sendAudience = useServerFn(requestEarlyAccess);
  const [errors, setErrors] = useState<AudienceErrors>({});
  const [countryIso, setCountryIso] = useState<CountryCode>("IN");

  const mutation = useMutation({
    mutationFn: (input: { data: AudienceInput }) =>
      submitWithFallback(sendAudience, submitAudienceSignup, input, "EarlyAccess"),
    onSuccess: (result) => {
      if (result.ok) {
        setErrors({});
        console.info("[EarlyAccess] submission saved", result.id ? { id: result.id } : "");
      } else {
        if (result.fieldErrors) setErrors(mapServerFieldErrors<AudienceFieldKey>(result.fieldErrors));
        console.error("[EarlyAccess] submission failed:", result.error);
      }
    },
    onError: (error) => {
      console.error("[EarlyAccess] request error:", error);
    },
  });

  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const clearError = (key: AudienceFieldKey) => {
    setErrors((prev) => {
      if (prev[key] === undefined) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setErrors({});
      if (done) mutation.reset();
    }
    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry : "";
    };

    const fullPhone = formatPhoneWithCountryCode(value("countryCode") || "+91", value("phone"));
    const parsed = audienceSchema.safeParse({
      name: value("name"),
      mobile: fullPhone,
      email: value("email"),
      trap: value("trap"),
    });

    if (!parsed.success) {
      const nextErrors = fieldErrors<AudienceFieldKey>(parsed.error, { mobile: "phone" });
      console.warn("[EarlyAccess] validation failed:", nextErrors);
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        document.getElementById(`early-access-${firstKey}`)?.focus();
      }
      return;
    }

    setErrors({});
    console.info("[EarlyAccess] submitting...");
    mutation.mutate({ data: parsed.data });
  }

  const inputClass = "h-11 border-border-strong bg-background/60 focus-visible:ring-primary";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md overflow-hidden rounded-[20px] border-border-strong bg-card p-6 text-card-foreground sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="relative">
          <DialogHeader className="text-left">
            <p className="text-xs font-bold tracking-[0.18em] text-primary-glow uppercase">
              Beta &amp; Insider Program
            </p>
            <DialogTitle className="mt-2 text-xl font-bold leading-snug tracking-tight text-foreground">
              Become part of our beta program and insider team and get access to our app before
              launch
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-sm leading-relaxed text-soft">
              Be among the first to discover stories beyond the boundaries of mainstream cinema when
              CineBenk launches.
            </DialogDescription>
          </DialogHeader>

          {done ? (
            <div role="status" className="mt-6 rounded-2xl border border-border bg-background/60 p-6">
              <CheckCircle2 className="size-8 text-primary-glow" aria-hidden />
              <p className="mt-3 text-lg font-semibold">Thank you for your interest.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                You're on the list. We will get in touch with you soon.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                className="mt-5 border-border-strong bg-transparent hover:bg-background/60"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <FormField id="early-access-name" label="Name" error={errors.name}>
                <Input
                  id="early-access-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  onChange={() => clearError("name")}
                  {...fieldAria("early-access", "name", errors.name)}
                  className={inputClass}
                />
              </FormField>

              <FormField id="early-access-phone" label="Mobile number" error={errors.phone}>
                <div className="flex gap-2">
                  <CountryCodePicker
                    value={countryIso}
                    disablePortal
                    onChange={(iso) => {
                      setCountryIso(iso);
                      clearError("phone");
                    }}
                  />
                  <Input
                    id="early-access-phone"
                    name="phone"
                    type="tel"
                    placeholder="98765 43210"
                    autoComplete="tel-national"
                    required
                    onChange={() => clearError("phone")}
                    {...fieldAria("early-access", "phone", errors.phone)}
                    className={inputClass}
                  />
                </div>
              </FormField>

              <FormField id="early-access-email" label="Email" error={errors.email}>
                <Input
                  id="early-access-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  onChange={() => clearError("email")}
                  {...fieldAria("early-access", "email", errors.email)}
                  className={inputClass}
                />
              </FormField>

              {/* Hidden from people; bots fill it */}
              <input
                name="trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] size-px opacity-0"
              />

              {failed ? (
                <p role="alert" className="text-sm text-destructive">
                  {mutation.data?.ok === false
                    ? mutation.data.error
                    : "Something went wrong and your details were not saved. Please try again."}
                </p>
              ) : null}

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="h-12 w-full rounded-[10px] text-[15px] font-bold hover:bg-[var(--primary-hover)]"
              >
                {mutation.isPending ? "Sending…" : "Get early access"}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
