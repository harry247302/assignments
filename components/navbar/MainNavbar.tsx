"use client";

import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import type { SecondaryLink } from "@/types/navbar";

const centerLinks: SecondaryLink[] = [
  { id: "ai", label: "SourcingAI", href: "#" },
  { id: "secure", label: "Secured Trading Service", href: "#" },
  { id: "video", label: "Video Channel", href: "#" },
  { id: "top", label: "Top-ranking Products", href: "#" },
];

const rightDropdowns: SecondaryLink[] = [
  { id: "supplier", label: "Supplier", href: "#" },
  { id: "buyer", label: "Buyer", href: "#" },
  { id: "help", label: "Help", href: "#" },
  { id: "apps", label: "Apps", href: "#" },
  { id: "lang", label: "English", href: "#" },
];

export function MainNavbar() {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-4 lg:px-6">
        {/* Left: All Categories */}
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="All categories"
        >
          <Menu className="h-4 w-4" />
          <span>All Categories</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Center */}
        <div className="hidden flex-1 justify-center gap-6 lg:flex">
          {centerLinks.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-secondary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="hidden items-center gap-4 md:flex">
          {rightDropdowns.map((d) => (
            <button
              key={d.id}
              type="button"
              className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={d.label}
            >
              {d.label}
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

