"use client";

import { ChevronDown, Search } from "lucide-react";
import { useId, useState } from "react";

export interface SearchBarProps {
  placeholder?: string;
  dropdownLabel?: string;
  related?: { label: string; href: string }[];
  compactOnMobile?: boolean;
}

export function SearchBar({
  placeholder = "electrical contact",
  dropdownLabel = "Suppliers",
  compactOnMobile = false,
  related = [
    { label: "Silver Contact Manufacturers", href: "#" },
    { label: "Contact Point Manufacturers", href: "#" },
    { label: "Contact Block Manufacturers", href: "#" },
    { label: "More", href: "#" },
  ],
}: SearchBarProps) {
  const inputId = useId();
  const [value, setValue] = useState(placeholder);

  return (
    <div className="w-full">
      <div className="flex w-full items-stretch overflow-hidden rounded-md border border-border bg-white shadow-sm dark:bg-card">
        <button
          type="button"
          className="hidden items-center gap-1 border-r border-border bg-accent px-3 text-sm font-semibold text-secondary transition-colors hover:bg-accent/80 sm:flex"
          aria-label="Select search type"
        >
          {dropdownLabel}
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>

        <label htmlFor={inputId} className="sr-only">
          Search
        </label>
        <input
          id={inputId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className={`min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:px-4 ${
            compactOnMobile ? "py-2 sm:py-3" : "py-3"
          }`}
        />

        <button
          type="button"
          className={`inline-flex shrink-0 items-center justify-center gap-2 bg-primary text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            compactOnMobile ? "px-3 sm:px-5" : "px-5"
          }`}
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>

      <div className="mt-2 hidden flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground md:flex">
        {related.map((r, idx) => (
          <a
            key={r.label}
            href={r.href}
            className="transition-colors hover:text-secondary"
          >
            {r.label}
            {idx < related.length - 1 && (
              <span className="ml-3 text-border" aria-hidden="true">
                |
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

