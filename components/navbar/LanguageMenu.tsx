"use client";

import { cn } from "@/lib/cn";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
}

const DEFAULT_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ" },
];

export function LanguageMenu({
  className,
  languages = DEFAULT_LANGUAGES,
  variant = "default",
}: {
  className?: string;
  languages?: LanguageOption[];
  variant?: "default" | "icon";
}) {
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<LanguageOption>(languages[0]);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedLabel = useMemo(() => selected.label, [selected.label]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          variant === "icon"
            ? "inline-flex h-9 w-9 items-center justify-center rounded-md"
            : "flex w-[88px] flex-col items-center justify-center rounded-md px-2 py-1.5 text-center"
        )}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={variant === "icon" ? `Language: ${selectedLabel}` : undefined}
      >
        {variant === "icon" ? (
          <Languages className="h-5 w-5 text-foreground" />
        ) : (
          <>
            <div className="relative mb-1 flex items-center">
              <Languages className="h-5 w-5 text-foreground transition-transform group-hover:-translate-y-0.5" />
              <ChevronDown className="absolute -right-4 top-0.5 h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <span className="text-[12px] font-medium text-foreground">
              {selectedLabel}
            </span>
          </>
        )}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Select language"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[260px] overflow-hidden rounded-md border border-border bg-background shadow-xl"
        >
          <div className="border-b border-border bg-muted px-3 py-2">
            <p className="text-xs font-semibold text-foreground">Language</p>
            <p className="text-[11px] text-muted-foreground">
              Choose your preferred language
            </p>
          </div>
          <div className="max-h-[320px] overflow-auto p-1">
            {languages.map((lang) => {
              const active = lang.code === selected.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setSelected(lang);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left transition-colors",
                    active ? "bg-secondary/10" : "hover:bg-muted"
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {lang.label}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {lang.nativeLabel}
                    </p>
                  </div>
                  {active && <Check className="h-4 w-4 text-secondary" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

