"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Camera,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  MessageCircle,
  Star,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface SupplierStripProduct {
  id: string;
  name: string;
  price: string;
  unit: string;
  image: string;
}

interface SupplierStripProps {
  supplierName: string;
  supplierLogo: string;
  ratingLabel: string;
  heroImage: string;
  heroTag?: string;
  products: SupplierStripProduct[];
}

export function SupplierStrip({
  supplierName,
  supplierLogo,
  ratingLabel,
  heroImage,
  heroTag = "Office",
  products,
}: SupplierStripProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const items = useMemo(() => products.slice(0, 6), [products]);

  const update = () => {
    const el = railRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scrollBy = (dir: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const amount = Math.round(el.clientWidth * 0.75);
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
    setTimeout(update, 220);
  };

  return (
    <section className="py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-md border border-border bg-card">
          <div className="grid gap-0 lg:grid-cols-[360px_1fr]">
            {/* Left hero media */}
            <div className="relative overflow-hidden border-b border-border lg:border-b-0 lg:border-r">
              <div className="relative aspect-[16/9] w-full lg:aspect-[4/3]">
                <Image
                  src={heroImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 360px"
                  priority
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/25" />

                {/* Play + camera chips */}
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                    <CirclePlay className="h-4 w-4" />
                    Video
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                    <Camera className="h-4 w-4" />
                    360°
                  </span>
                </div>

                {/* Bottom tag */}
                <div className="absolute bottom-3 left-3 inline-flex items-center rounded bg-black/55 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
                  {heroTag}
                </div>

                {/* Counter */}
                <div className="absolute bottom-3 right-3 rounded bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  1/10
                </div>
              </div>
            </div>

            {/* Right: supplier header + rail */}
            <div className="min-w-0">
              {/* Supplier header */}
              <div className="flex flex-col gap-3 border-b border-border p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded border border-border bg-muted">
                    <Image
                      src={supplierLogo}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-bold text-foreground">
                        {supplierName}
                      </p>
                      <BadgeCheck className="h-4 w-4 text-secondary" />
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <span>{ratingLabel}</span>
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <Star className="h-3.5 w-3.5 text-muted-foreground/40" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <Link
                    href="#"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-sm border border-primary bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground",
                      "transition-colors hover:bg-primary/90"
                    )}
                  >
                    Contact Now
                  </Link>
                  <Link
                    href="#"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground",
                      "transition-colors hover:bg-muted"
                    )}
                  >
                    <MessageCircle className="h-4 w-4 text-secondary" />
                    Chat
                  </Link>
                </div>
              </div>

              {/* Products rail */}
              <div className="relative p-3 sm:p-4">
                <button
                  type="button"
                  onClick={() => scrollBy("left")}
                  disabled={!canLeft}
                  className={cn(
                    "absolute left-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors",
                    "hover:bg-muted disabled:opacity-40 lg:flex"
                  )}
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div
                  ref={railRef}
                  onScroll={update}
                  className="flex gap-4 overflow-x-auto pb-1 lg:gap-5"
                  style={{ scrollbarWidth: "none" }}
                >
                  {items.map((p, idx) => (
                    <Link
                      key={p.id}
                      href="#"
                      className="group w-[168px] shrink-0"
                      aria-label={p.name}
                    >
                      <div
                        className={cn(
                          "relative overflow-hidden border bg-white dark:bg-card",
                          idx === 0 ? "border-primary" : "border-border"
                        )}
                      >
                        <div className="relative aspect-square">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            sizes="168px"
                          />
                        </div>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-foreground">
                        {p.name}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-foreground">
                        {p.price}
                        <span className="ml-1 text-xs font-semibold text-muted-foreground">
                          / {p.unit}
                        </span>
                      </p>
                    </Link>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollBy("right")}
                  disabled={!canRight}
                  className={cn(
                    "absolute right-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-colors",
                    "hover:bg-muted disabled:opacity-40 lg:flex"
                  )}
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

