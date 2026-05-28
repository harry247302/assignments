"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Dot } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface StoryItem {
  id: string;
  title: string;
  date: string;
  image: string;
}

interface BlogItem {
  id: string;
  title: string;
  image: string;
}

function RailArrows({
  onLeft,
  onRight,
  canLeft,
  canRight,
  className,
}: {
  onLeft: () => void;
  onRight: () => void;
  canLeft: boolean;
  canRight: boolean;
  className?: string;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onLeft}
        disabled={!canLeft}
        className={cn(
          "absolute left-1 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full",
          "bg-white/90 shadow-md ring-1 ring-black/10 backdrop-blur transition-colors hover:bg-white",
          "disabled:opacity-40 lg:flex",
          className
        )}
        aria-label="Scroll left"
      >
        <ChevronLeft className="h-5 w-5 text-slate-900" />
      </button>
      <button
        type="button"
        onClick={onRight}
        disabled={!canRight}
        className={cn(
          "absolute right-1 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full",
          "bg-white/90 shadow-md ring-1 ring-black/10 backdrop-blur transition-colors hover:bg-white",
          "disabled:opacity-40 lg:flex",
          className
        )}
        aria-label="Scroll right"
      >
        <ChevronRight className="h-5 w-5 text-slate-900" />
      </button>
    </>
  );
}

export function StoriesAndBlogs() {
  const storiesRef = useRef<HTMLDivElement>(null);
  const blogsRef = useRef<HTMLDivElement>(null);
  const [storiesLeft, setStoriesLeft] = useState(false);
  const [storiesRight, setStoriesRight] = useState(true);
  const [blogsLeft, setBlogsLeft] = useState(false);
  const [blogsRight, setBlogsRight] = useState(true);

  const stories: StoryItem[] = useMemo(
    () => [
      {
        id: "s1",
        title: "7 Amazing Benefits Of Using Skin Ointment Daily",
        date: "May 26, 2026",
        image:
          "https://images.unsplash.com/photo-1556228724-4b14c93b8b4a?w=720&h=1280&fit=crop",
      },
      {
        id: "s2",
        title:
          "Top 6 Must-Have Concrete Equipment For Modern Construction",
        date: "May 4, 2026",
        image:
          "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=720&h=1280&fit=crop",
      },
      {
        id: "s3",
        title: "How To Choose Reliable Kerosene Oil Suppliers For Your Business",
        date: "May 4, 2026",
        image:
          "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=720&h=1280&fit=crop",
      },
      {
        id: "s4",
        title: "How Oil Lubricants Reduce Engine Wear And Tear",
        date: "April 29, 2026",
        image:
          "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=720&h=1280&fit=crop",
      },
      {
        id: "s5",
        title: "How Choose The Right Computer Desk For Your Home Office",
        date: "April 23, 2026",
        image:
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=720&h=1280&fit=crop",
      },
      {
        id: "s6",
        title: "How To Choose The Right Men’s Casual Shirts",
        date: "April 23, 2026",
        image:
          "https://images.unsplash.com/photo-1520975958225-0d42b738f3d6?w=720&h=1280&fit=crop",
      },
    ],
    []
  );

  const blogs: BlogItem[] = useMemo(
    () => [
      {
        id: "b1",
        title:
          "Automobile Interior Accessories Suppliers and Wholesale Dealers Transforming...",
        image:
          "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&h=700&fit=crop",
      },
      {
        id: "b2",
        title:
          "Best Tyre and Tube Manufacturers in India Offering Wholesale Deals for Commerci...",
        image:
          "https://images.unsplash.com/photo-1603386329225-868f9b1ee6e9?w=1200&h=700&fit=crop",
      },
      {
        id: "b3",
        title:
          "How to Choose Reliable Auto Electrical Parts Suppliers and Manufacturers for Bu...",
        image:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=700&fit=crop",
      },
      {
        id: "b4",
        title:
          "Growing Demand for Organic Farming Products and Business Opportunities in India",
        image:
          "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=700&fit=crop",
      },
      {
        id: "b5",
        title: "Top Animal Feed Products Across India for Poultry and Dairy",
        image:
          "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&h=700&fit=crop",
      },
    ],
    []
  );

  const update = (
    el: HTMLDivElement | null,
    setLeft: (v: boolean) => void,
    setRight: (v: boolean) => void
  ) => {
    if (!el) return;
    setLeft(el.scrollLeft > 4);
    setRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: "left" | "right"
  ) => {
    const el = ref.current;
    if (!el) return;
    const amt = Math.round(el.clientWidth * 0.85);
    el.scrollBy({ left: dir === "left" ? -amt : amt, behavior: "smooth" });
    setTimeout(() => {
      if (ref === storiesRef) update(el, setStoriesLeft, setStoriesRight);
      if (ref === blogsRef) update(el, setBlogsLeft, setBlogsRight);
    }, 220);
  };

  return (
    <section className="py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Stories */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              B2B Web Stories
            </h2>
          </div>

          <div className="relative">
            <RailArrows
              onLeft={() => scrollRail(storiesRef, "left")}
              onRight={() => scrollRail(storiesRef, "right")}
              canLeft={storiesLeft}
              canRight={storiesRight}
            />

            <div
              ref={storiesRef}
              onScroll={() =>
                update(storiesRef.current, setStoriesLeft, setStoriesRight)
              }
              className="flex gap-4 overflow-x-auto pb-2"
              style={{ scrollbarWidth: "none" }}
            >
              {stories.map((s, idx) => (
                <Link
                  key={s.id}
                  href="#"
                  className={cn(
                    "group relative shrink-0 overflow-hidden rounded-2xl",
                    "w-[180px] sm:w-[190px] md:w-[200px]",
                    "h-[250px] sm:h-[260px] md:h-[270px]",
                    "bg-black ring-1 ring-black/10"
                  )}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="200px"
                    priority={idx < 2}
                  />

                  {/* bottom gradient like reference */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

                  {/* circle marker bottom-right */}
                  <div className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20 backdrop-blur">
                    <Dot className="h-5 w-5 text-white/85" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="line-clamp-3 text-xs font-semibold leading-snug text-white">
                      {s.title}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-white/80">
                      {s.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Blogs */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Latest B2B Trade Blogs
            </h2>
          </div>

          <div className="relative">
            <RailArrows
              onLeft={() => scrollRail(blogsRef, "left")}
              onRight={() => scrollRail(blogsRef, "right")}
              canLeft={blogsLeft}
              canRight={blogsRight}
            />

            <div
              ref={blogsRef}
              onScroll={() => update(blogsRef.current, setBlogsLeft, setBlogsRight)}
              className="flex gap-4 overflow-x-auto pb-2"
              style={{ scrollbarWidth: "none" }}
            >
              {blogs.map((b) => (
                <Link key={b.id} href="#" className="group w-[220px] shrink-0">
                  <div className="overflow-hidden rounded-md border border-border bg-white shadow-sm dark:bg-card">
                    <div className="relative aspect-[16/9]">
                      <Image
                        src={b.image}
                        alt={b.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        sizes="220px"
                      />
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-foreground">
                    {b.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

