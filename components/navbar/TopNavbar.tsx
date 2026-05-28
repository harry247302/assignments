"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Mail,
  MessageSquareText,
  ShoppingBasket,
} from "lucide-react";
import { SearchBar } from "@/components/navbar/SearchBar";
import { ThemeToggle } from "@/components/navbar/ThemeToggle";
import { LanguageMenu } from "@/components/navbar/LanguageMenu";
import type { TopActionItem } from "@/types/navbar";
export interface TopNavbarProps {
  onOpenMobileMenu: () => void;
}

const actions: TopActionItem[] = [
  { id: "messages", label: "Messages", href: "#", icon: MessageSquareText },
  { id: "basket", label: "Basket", href: "#", icon: ShoppingBasket },
  { id: "signin", label: "Sign in", href: "#", icon: Mail },
  { id: "language", label: "English", href: "#", icon: Mail },
];

const mobileQuickActions = actions.filter((a) => a.id !== "language");

export function TopNavbar({ onOpenMobileMenu }: TopNavbarProps) {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto max-w-[100vw] px-3 py-2 sm:px-4 sm:py-3 lg:px-6">
        {/* Main layout: stacks on mobile/tablet, single row on large screens */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-4">
          {/* Row 1: brand + location + mobile/tablet actions */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:shrink-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
              aria-label="Open menu"
            >
              <span className="block h-4 w-4" aria-hidden="true">
                <span className="block h-0.5 w-4 rounded bg-foreground" />
                <span className="mt-1.5 block h-0.5 w-4 rounded bg-foreground" />
                <span className="mt-1.5 block h-0.5 w-4 rounded bg-foreground" />
              </span>
            </button>

            <Link href="/" className="shrink-0">
              <Image
                src="/Globalb2bmart.png"
                alt="GlobalB2BMart"
                width={220}
                height={50}
                className="h-8 w-auto max-w-[130px] sm:h-9 sm:max-w-[180px] lg:h-10 lg:max-w-[220px]"
                priority
              />
            </Link>

            {/* Location — tablet/desktop beside logo */}
            <div className="hidden min-w-0 flex-col leading-tight md:flex lg:max-w-[200px] xl:max-w-none">
              <span className="truncate text-[10px] font-medium text-muted-foreground sm:text-[11px]">
                Delivering to New Delhi 110043
              </span>
              <Link
                href="#"
                className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-secondary sm:text-[13px]"
                aria-label="Update delivery location"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground sm:h-4 sm:w-4" />
                <span className="truncate">Update location</span>
              </Link>
            </div>

            {/* Mobile quick actions (icon only) */}
            <div className="ml-auto flex items-center gap-0.5 sm:gap-1 md:hidden">
              {mobileQuickActions.map(({ id, href, icon: Icon, label }) => (
                <Link
                  key={id}
                  href={href}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
              <LanguageMenu variant="icon" />
              <ThemeToggle />
            </div>

            {/* Tablet: compact text actions */}
            <div className="ml-auto hidden items-center gap-1 md:flex lg:hidden">
              <ThemeToggle />
              {actions.map(({ id, label, href, icon: Icon }) => {
                if (id === "language") {
                  return <LanguageMenu key={id} />;
                }
                return (
                  <Link
                    key={id}
                    href={href}
                    className="group flex w-[72px] flex-col items-center rounded-md px-1 py-1 text-center transition-colors hover:bg-muted"
                  >
                    <Icon className="mb-0.5 h-4 w-4 text-foreground" />
                    <span className="text-[10px] font-medium leading-tight text-foreground">
                      {label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Row 2: search (full width on mobile/tablet) */}
          <div className="w-full min-w-0 lg:flex-1">
            <div className="mx-auto w-full lg:max-w-[680px]">
              <SearchBar compactOnMobile />
            </div>
          </div>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <ThemeToggle />
            <div className="flex items-end gap-1 xl:gap-2">
              {actions.map(({ id, label, href, icon: Icon }) => {
                if (id === "language") {
                  return <LanguageMenu key={id} />;
                }
                return (
                  <Link
                    key={id}
                    href={href}
                    className="group flex w-[76px] flex-col items-center justify-center rounded-md px-2 py-1.5 text-center transition-colors hover:bg-muted xl:w-[88px]"
                  >
                    <Icon className="mb-1 h-5 w-5 text-foreground transition-transform group-hover:-translate-y-0.5" />
                    <span className="text-[11px] font-medium text-foreground xl:text-[12px]">
                      {label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile location strip */}
        <div className="flex items-center gap-1.5 border-t border-border/60 pt-2 md:hidden">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] text-muted-foreground">
              Delivering to New Delhi 110043
            </p>
            <Link
              href="#"
              className="text-xs font-semibold text-foreground transition-colors hover:text-secondary"
            >
              Update location
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
