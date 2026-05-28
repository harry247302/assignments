"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  /** Tailwind gradient classes for overlay */
  gradient: string;
}

const BANNERS: BannerItem[] = [
  {
    id: "b1",
    title: "Global B2B Sourcing Made Simple",
    subtitle: "Connect with verified suppliers across India and 195+ countries",
    cta: "Start Sourcing",
    href: "#",
    image:
      "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
  {
    id: "b2",
    title: "Verified Manufacturers & Exporters",
    subtitle: "Audited profiles · MOQ transparency · Secure inquiries",
    cta: "Browse Suppliers",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",    gradient: "",
  },
  {
    id: "b3",
    title: "Industrial Equipment Deals",
    subtitle: "Machinery, tools, and factory automation at wholesale prices",
    cta: "Shop Industrial",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
        gradient: "",
  },
  {
    id: "b4",
    title: "Electronics & Components Hub",
    subtitle: "Semiconductors, sensors, PCBs — bulk orders welcome",
    cta: "Explore Electronics",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
  {
    id: "b5",
    title: "Agriculture & Food Products",
    subtitle: "Farm equipment, seeds, organic produce from trusted sellers",
    cta: "View Agriculture",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
  {
    id: "b6",
    title: "Become a Verified Supplier",
    subtitle: "List products free · Reach global buyers · Grow your exports",
    cta: "Sell on GlobalB2BMart",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
  {
    id: "b7",
    title: "Request for Quotation (RFQ)",
    subtitle: "Post your buying needs — get quotes from multiple suppliers",
    cta: "Post My RFQ",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
  {
    id: "b8",
    title: "B2B Trade Festival — Limited Offers",
    subtitle: "Up to 70% off on bestsellers · Ends soon",
    cta: "Grab Deals",
    href: "#",
    image:
    "https://www.globalb2bmart.com/assets/shaktitex.jpeg",
    gradient: "",
  },
];

const AUTO_PLAY_MS = 4000;

export function ScrollingBanners() {
  const banners = useMemo(() => BANNERS, []);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (index: number) => {
      const normalized = ((index % banners.length) + banners.length) % banners.length;
      setActive(normalized);
    },
    [banners.length]
  );

  const prev = () => go(active - 1);
  const next = () => go(active + 1);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % banners.length);
    }, AUTO_PLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, banners.length]);

  return (
    <section className="py-4 sm:py-5" aria-label="Promotional banners">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-lg border border-border bg-card shadow-sm"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Slides — one visible, auto-advance with horizontal slide */}
          <div
            className="relative aspect-[16/7] w-full overflow-hidden sm:aspect-[16/6] lg:aspect-[16/5]"
            aria-live="polite"
          >
            <div
              className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
              style={{
                width: `${banners.length * 100}%`,
                transform: `translateX(-${(active / banners.length) * 100}%)`,
              }}
            >
              {banners.map((banner, idx) => (
                <Link
                  key={banner.id}
                  href={banner.href}
                  className="relative block h-full shrink-0"
                  style={{ width: `${100 / banners.length}%` }}
                  aria-hidden={idx !== active}
                  tabIndex={idx === active ? 0 : -1}
                >
                  <img
                    src={banner.image}
                    alt={banner.title}
                    // fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 1280px"
                    // priority={idx < 2}
                  />
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r",
                      banner.gradient
                    )}
                  />
                  <div className="absolute inset-0 flex items-center">
                    <div className="max-w-xl px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/80 sm:text-sm">
                        GlobalB2BMart
                      </p>
                      <h2 className="text-xl font-extrabold leading-tight text-white sm:text-2xl lg:text-3xl">
                        {banner.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm text-white/90 sm:text-base">
                        {banner.subtitle}
                      </p>
                      <span className="mt-4 inline-flex rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.02] sm:px-5">
                        {banner.cta}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Prev / Next */}
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-foreground shadow-md ring-1 ring-black/10 transition-colors hover:bg-white sm:left-3 sm:h-10 sm:w-10"
            aria-label="Previous banner"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-foreground shadow-md ring-1 ring-black/10 transition-colors hover:bg-white sm:right-3 sm:h-10 sm:w-10"
            aria-label="Next banner"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div
            className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2 sm:bottom-4"
            role="tablist"
            aria-label="Banner slides"
          >
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to slide ${i + 1}: ${banner.title}`}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === active
                    ? "w-7 bg-primary"
                    : "w-2 bg-white/60 hover:bg-white/90"
                )}
              />
            ))}
          </div>

          {/* Slide counter */}
          <p className="absolute right-3 top-3 z-20 rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm sm:right-4 sm:top-4">
            {active + 1} / {banners.length}
          </p>
        </div>
      </div>
    </section>
  );
}
