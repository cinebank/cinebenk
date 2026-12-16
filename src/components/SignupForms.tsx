import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import type { CountryCode } from "libphonenumber-js";
import type { z } from "zod";

import { CountryCodePicker } from "@/components/CountryCodePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  audienceSchema,
  filmmakerSchema,
  type AudienceInput,
  type FilmmakerInput,
} from "@/lib/signups";
import { submitAudienceSignup, submitFilmmakerSignup, type SignupResult } from "@/lib/signups.api";
import { registerFilmmaker, requestEarlyAccess } from "@/lib/signups.functions";

export type JoinMode = "audience" | "filmmaker";

type Errors = Record<string, string>;

const copy = {
  audience: {
    option: "For audience",
    title: "Get early access",
    description:
      "Be among the first to discover stories beyond the boundaries of mainstream cinema when CineBenk launches.",
    phoneLabel: "Mobile number",
    submit: "Get early access",
    successTitle: "You're on the list.",
  },
  filmmaker: {
    option: "For filmmakers",
    title: "Join as a filmmaker",
    description:
      "Independent filmmaker, director, producer or production house — register your interest and bring your films to CineBenk.",
    phoneLabel: "Phone number",
    submit: "Join as a filmmaker",
    successTitle: "You're registered.",
  },
} as const;

const modes: JoinMode[] = ["audience", "filmmaker"];

function formatPhoneWithCountryCode(countryCode: string, rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("+")) return trimmed;
  return `${countryCode} ${trimmed}`;
}

function fieldErrors(error: z.ZodError): Errors {
  const out: Errors = {};
  for (const issue of error.issues) {
    // The audience schema calls the phone field "mobile"; the form has one phone input.
    const key = issue.path[0] === "mobile" ? "phone" : issue.path[0];
    if (typeof key === "string" && out[key] === undefined) out[key] = issue.message;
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
  mode: JoinMode,
): Promise<SignupResult> {
  try {
    return await serverCall(input);
  } catch (error) {
    if (canUseDirectCorsFallback()) {
      console.warn(`[JoinForm:${mode}] serverFn unavailable, falling back to direct API`);
      return directCall(input.data);
    }
    throw error;
  }
}

function createMutationLogger(mode: JoinMode, onValidationErrors: (fieldErrors: Errors) => void) {
  return {
    onSuccess: (result: SignupResult) => {
      if (result.ok) {
        onValidationErrors({});
        console.info(`[JoinForm:${mode}] submission saved`, result.id ? { id: result.id } : "");
      } else {
        if (result.fieldErrors) onValidationErrors(result.fieldErrors);
        console.error(`[JoinForm:${mode}] submission failed:`, result.error);
      }
    },
    onError: (error: Error) => {
      console.error(`[JoinForm:${mode}] request error:`, error);
    },
  };
}

/** One sign-up form; the option at the top switches between audience and filmmaker. */
export function JoinForm({
  mode,
  onModeChange,
}: {
  mode: JoinMode;
  onModeChange: (mode: JoinMode) => void;
}) {
  const sendAudience = useServerFn(requestEarlyAccess);
  const sendFilmmaker = useServerFn(registerFilmmaker);
  const [errors, setErrors] = useState<Errors>({});
  const [countryIso, setCountryIso] = useState<CountryCode>("IN");

  const audience = useMutation({
    mutationFn: (input: { data: AudienceInput }) =>
      submitWithFallback(sendAudience, submitAudienceSignup, input, "audience"),
    ...createMutationLogger("audience", setErrors),
  });
  const filmmaker = useMutation({
    mutationFn: (input: { data: FilmmakerInput }) =>
      submitWithFallback(sendFilmmaker, submitFilmmakerSignup, input, "filmmaker"),
    ...createMutationLogger("filmmaker", setErrors),
  });

  const text = copy[mode];
  const mutation = mode === "audience" ? audience : filmmaker;
  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry : "";
    };
    const common = { name: value("name"), email: value("email"), trap: value("trap") };
    const fullPhone = formatPhoneWithCountryCode(value("countryCode") || "+91", value("phone"));

    if (mode === "audience") {
      const parsed = audienceSchema.safeParse({ ...common, mobile: fullPhone });
      if (!parsed.success) {
        const nextErrors = fieldErrors(parsed.error);
        console.warn("[JoinForm:audience] validation failed:", nextErrors);
        return setErrors(nextErrors);
      }
      setErrors({});
      console.info("[JoinForm:audience] submitting...");
      audience.mutate({ data: parsed.data });
    } else {
      const parsed = filmmakerSchema.safeParse({
        ...common,
        phone: fullPhone,
        profileLink: value("profileLink"),
      });
      if (!parsed.success) {
        const nextErrors = fieldErrors(parsed.error);
        console.warn("[JoinForm:filmmaker] validation failed:", nextErrors);
        return setErrors(nextErrors);
      }
      setErrors({});
      console.info("[JoinForm:filmmaker] submitting...");
      filmmaker.mutate({ data: parsed.data });
    }
  }

  const fields = [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Your full name",
      autoComplete: "name",
    },
    {
      name: "phone",
      label: text.phoneLabel,
      type: "tel",
      placeholder: "98765 43210",
      autoComplete: "tel-national",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
    },
    ...(mode === "filmmaker"
      ? [
          {
            name: "profileLink",
            label: "Profile link",
            type: "url",
            placeholder: "IMDb, YouTube, Instagram or website",
            autoComplete: "url",
            optional: true,
          },
        ]
      : []),
  ];

  return (
    <section
      aria-labelledby="join-form-title"
      className="relative overflow-hidden rounded-[18px] border border-border bg-card p-6 sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative">
        <div
          role="radiogroup"
          aria-label="I am joining as"
          className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-background/60 p-1"
        >
          {modes.map((item) => {
            const selected = item === mode;
            return (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setErrors({});
                  onModeChange(item);
                }}
                className={`rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {copy[item].option}
              </button>
            );
          })}
        </div>

        <h3 id="join-form-title" className="mt-6">
          {text.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-soft">{text.description}</p>

        {done ? (
          <div role="status" className="mt-6 rounded-2xl border border-border bg-background/60 p-6">
            <CheckCircle2 className="size-8 text-primary-glow" aria-hidden />
            <p className="mt-3 text-lg font-semibold">Thank you for your interest.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {text.successTitle} We will get in touch with you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {fields.map((field) => {
              const inputId = `join-${field.name}`;
              const error = errors[field.name];
              const optional = "optional" in field && field.optional;
              const inputElement = (
                <Input
                  id={inputId}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required={!optional}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${inputId}-error` : undefined}
                  className="h-11 bg-background/60"
                />
              );
              return (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={inputId}>
                    {field.label}
                    {optional ? (
                      <span className="font-normal text-muted-foreground"> (optional)</span>
                    ) : null}
                  </Label>
                  {field.name === "phone" ? (
                    <div className="flex gap-2">
                      <CountryCodePicker
                        value={countryIso}
                        onChange={(iso) => setCountryIso(iso)}
                      />
                      {inputElement}
                    </div>
                  ) : (
                    inputElement
                  )}
                  {error ? (
                    <p id={`${inputId}-error`} className="text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                </div>
              );
            })}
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
              {mutation.isPending ? "Sending…" : text.submit}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
