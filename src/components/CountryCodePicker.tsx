import { useMemo, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type CountryDialOption = {
  iso: CountryCode;
  name: string;
  dialCode: string;
  flag: string;
};

function toFlagEmoji(iso: string): string {
  return iso
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

function buildCountryOptions(): CountryDialOption[] {
  const regionNames =
    typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
      ? new Intl.DisplayNames(["en"], { type: "region" })
      : null;

  return getCountries()
    .map((iso) => {
      const name = regionNames?.of(iso) ?? iso;
      const dialCode = `+${getCountryCallingCode(iso)}`;
      return {
        iso,
        name,
        dialCode,
        flag: toFlagEmoji(iso),
      };
    })
    .sort((a, b) => {
      if (a.iso === "IN") return -1;
      if (b.iso === "IN") return 1;
      return a.name.localeCompare(b.name);
    });
}

export function CountryCodePicker({
  value,
  onChange,
  disablePortal = false,
}: {
  value: CountryCode;
  onChange: (iso: CountryCode, dialCode: string) => void;
  disablePortal?: boolean | undefined;
}) {
  const [open, setOpen] = useState(false);
  const options = useMemo(() => buildCountryOptions(), []);
  const selected = options.find((item) => item.iso === value) ??
    options[0] ?? { iso: "IN" as CountryCode, name: "India", dialCode: "+91", flag: "🇮🇳" };

  return (
    <>
      <input type="hidden" name="countryCode" value={selected.dialCode} />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-label={`Country code (${selected.name} ${selected.dialCode})`}
            className="inline-flex h-11 shrink-0 items-center justify-between gap-2 rounded-md border border-input bg-background/60 px-3 text-sm text-foreground shadow-sm transition-colors hover:bg-background/80 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span aria-hidden>{selected.flag}</span>
              <span className="font-medium tabular-nums">{selected.dialCode}</span>
            </span>
            <ChevronsUpDown className="size-3.5 opacity-60" aria-hidden />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          disablePortal={disablePortal}
          className="w-[300px] border-border bg-card p-0 text-card-foreground"
        >
          <Command className="bg-card text-card-foreground">
            <CommandInput placeholder="Search country or code (e.g. India, +91)..." />
            <CommandList className="max-h-[260px]">
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {options.map((entry) => {
                  const isSelected = entry.iso === selected.iso;
                  return (
                    <CommandItem
                      key={entry.iso}
                      value={`${entry.name} ${entry.iso} ${entry.dialCode}`}
                      onSelect={() => {
                        onChange(entry.iso, entry.dialCode);
                        setOpen(false);
                      }}
                      className="cursor-pointer justify-between gap-2 py-2"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span aria-hidden>{entry.flag}</span>
                        <span className="truncate">{entry.name}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                        {entry.dialCode}
                        <Check
                          className={cn("size-3.5", isSelected ? "opacity-100" : "opacity-0")}
                          aria-hidden
                        />
                      </span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </>
  );
}
