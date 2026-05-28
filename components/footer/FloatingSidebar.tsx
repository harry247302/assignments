"use client";

import { ArrowUp, ClipboardList, Globe2, MessageCircle } from "lucide-react";
import Link from "next/link";

const items = [
  { label: "Messenger", href: "#", icon: MessageCircle },
  { label: "Accio Work", href: "#", icon: ClipboardList },
  { label: "globalb2bmart.com", href: "https://globalb2bmart.com", icon: Globe2, highlight: true },
  { label: "Survey", href: "#", icon: ClipboardList },
];

export function FloatingSidebar() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <aside
      className="fixed bottom-24 right-3 z-40 hidden w-[72px] flex-col overflow-hidden rounded-lg border border-border bg-white shadow-lg lg:flex dark:bg-card"
      aria-label="Quick actions"
    >
      {items.map(({ label, href, icon: Icon, highlight }) => (
        <Link
          key={label}
          href={href}
          className="flex flex-col items-center gap-1 border-b border-border px-2 py-3 text-center transition-colors hover:bg-muted last:border-b-0"
        >
          <Icon
            className={`h-5 w-5 ${highlight ? "text-secondary" : "text-muted-foreground"}`}
          />
          <span
            className={`max-w-[64px] text-[8px] font-medium leading-tight break-all ${
              highlight ? "text-secondary" : "text-muted-foreground"
            }`}
          >
            {label}
          </span>
        </Link>
      ))}
      <button
        type="button"
        onClick={scrollTop}
        className="flex flex-col items-center gap-1 px-2 py-3 text-center transition-colors hover:bg-muted"
      >
        <ArrowUp className="h-5 w-5 text-muted-foreground" />
        <span className="text-[9px] font-medium text-muted-foreground">Back to top</span>
      </button>
    </aside>
  );
}
