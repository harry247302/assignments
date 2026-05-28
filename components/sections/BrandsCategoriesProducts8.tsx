"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface BrandItem {
  id: string;
  name: string;
  logo: string;
}

interface CategoryCard {
  id: string;
  name: string;
  image: string;
}

interface ProductCard {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
  mrp: string;
  off: string;
}

function ProductRailArrow({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "absolute right-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full",
        "bg-white shadow-md ring-1 ring-black/10 transition-colors hover:bg-slate-50",
        "disabled:opacity-40 lg:flex"
      )}
      aria-label="Scroll right"
    >
      <ChevronRight className="h-5 w-5 text-slate-900" />
    </button>
  );
}

export function BrandsCategoriesProducts8() {
  const brands: BrandItem[] = useMemo(
    () => [
      {
        id: "philips",
        name: "Philips",
        logo: "https://images.unsplash.com/photo-1612815154859-874b4f8e8f0e?w=120&h=120&fit=crop",
      },
      {
        id: "havells",
        name: "Havells",
        logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=120&fit=crop",
      },
      {
        id: "bajaj",
        name: "Bajaj",
        logo: "https://images.unsplash.com/photo-1585771724684-38269a496f5b?w=120&h=120&fit=crop",
      }
    //   {
    //     id: "whirlpool",
    //     name: "Whirlpool",
    //     logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=120&fit=crop",
    //   },
    ],
    []
  );

  const categories: CategoryCard[] = useMemo(
    () => [
      {
        id: "c1",
        name: "Refrigerators",
        image:
          "https://images.unsplash.com/photo-1571175443880-49e1b8c4e9b0?w=400&h=320&fit=crop",
      },
      {
        id: "c2",
        name: "Washing Machines",
        image:
          "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&h=320&fit=crop",
      },
      {
        id: "c3",
        name: "Air Conditioners",
        image:
          "https://images.unsplash.com/photo-1631545806609-65ba8f44e8a0?w=400&h=320&fit=crop",
      },
      {
        id: "c4",
        name: "Water Purifiers",
        image:
          "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=320&fit=crop",
      },
    ],
    []
  );

  const products: ProductCard[] = useMemo(
    () => [
      {
        id: "p1",
        title: "Whirlpool 240L Frost Free Double Door Refrigerator...",
        image:
          "https://images.unsplash.com/photo-1571175443880-49e1b8c4e9b0?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 312,
        price: "₹22,490",
        mrp: "₹28,900",
        off: "22% OFF",
      },
      {
        id: "p2",
        title: "LG 7 kg Front Load Fully Automatic Washing Machine...",
        image:
          "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 428,
        price: "₹28,999",
        mrp: "₹36,990",
        off: "21% OFF",
      },
      {
        id: "p3",
        title: "Voltas 1.5 Ton 3 Star Split Inverter AC with Copper Coil...",
        image:
          "https://images.unsplash.com/photo-1631545806609-65ba8f44e8a0?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 189,
        price: "₹32,990",
        mrp: "₹42,990",
        off: "23% OFF",
      },
      {
        id: "p4",
        title: "Kent Grand Plus 8L RO + UV + UF + TDS Water Purifier...",
        image:
          "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 567,
        price: "₹15,999",
        mrp: "₹19,500",
        off: "18% OFF",
      },
      {
        id: "p5",
        title: "Samsung 28L Convection Microwave Oven with Ceramic Enamel...",
        image:
          "https://images.unsplash.com/photo-1585659722983-3a0903a8d3b0?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 245,
        price: "₹9,990",
        mrp: "₹12,990",
        off: "23% OFF",
      },
      {
        id: "p6",
        title: "Havells Monza DX 15L Storage Water Heater Geyser 2000W...",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=500&h=500&fit=crop",
        rating: 4.4,
        reviews: 156,
        price: "₹6,299",
        mrp: "₹8,490",
        off: "25% OFF",
      },

      {
        id: "p7",
        title: "Havells Monza DX 15L Storage Water Heater Geyser 2000W...",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=500&h=500&fit=crop",
        rating: 4.4,
        reviews: 156,
        price: "₹6,299",
        mrp: "₹8,490",
        off: "25% OFF",
      },
    ],
    []
  );

  const railRef = useRef<HTMLDivElement>(null);
  const [canRight, setCanRight] = useState(true);

  const updateScroll = () => {
    const el = railRef.current;
    if (!el) return;
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scrollRight = () => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: Math.round(el.clientWidth * 0.75), behavior: "smooth" });
    setTimeout(updateScroll, 220);
  };

  return (
   <div>
    <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6">
        <h2 className="mt-4 text-base font-bold tracking-wide text-foreground sm:text-lg">
          APPLIANCES AND UTILITIES
        </h2>
      </div>
     <section className="bg-[#f0f2f5] rounded-lg">
      
      <div className="mx-auto max-w-7xl sm:p-4">
        {/* Top row: brands + category cards */}
        
        <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-4">
          {/* Top Brands card */}
          
          <div className="shrink-0 rounded-lg border border-border/60 bg-white p-4 shadow-sm dark:bg-card lg:w-[280px]">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              Top Brands &amp; Related Categories
            </h2>
            <div className="flex flex-wrap justify-between gap-4 sm:justify-start sm:gap-6">
              {brands.map((b) => (
                <Link
                  key={b.id}
                  href="#"
                  className="flex flex-col items-center gap-2 transition-opacity hover:opacity-80"
                >
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm dark:border-border">
                    <Image
                      src={b.logo}
                      alt={b.name}
                      fill
                      className=""
                      sizes="64px"
                    />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {b.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Category cards */}
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href="#"
                className="group overflow-hidden  rounded-lg bg-[#fdf2d9] shadow-sm dark:bg-amber-950/30"
              >
                <div 
                className="relative aspect-[4/3] overflow-hidden  from-amber-100/80 to-[#e8d4a8] dark:from-amber-900/40 dark:to-amber-950/60"
                >
                 
                <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className=" drop-shadow-md rounded-[20px] p-3 transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, 200px"
                      />
                </div>
                <div className=" text-center">
                  <p className="text-sm font-bold text-foreground">{cat.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Explore Now
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row: product carousel */}
        <div className="relative mt-4">
          <ProductRailArrow onClick={scrollRight} disabled={!canRight} />

          <div
            ref={railRef}
            onScroll={updateScroll}
            className="flex gap-3 overflow-x-auto pb-2 pr-6 lg:gap-4"
            style={{ scrollbarWidth: "none" }}
          >
            {products.map((p) => (
              <Link
                key={p.id}
                href="#"
                className="w-[168px] shrink-0 rounded-lg border border-border/60 bg-white p-3 shadow-sm transition-shadow hover:shadow-md dark:bg-card sm:w-[180px]"
              >
                <div className="relative mb-3 aspect-square overflow-hidden rounded-md bg-muted">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="180px"
                  />
                </div>

                <div className="mb-2 flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-0.5 rounded-sm bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {p.rating.toFixed(1)}
                    <Star className="h-2.5 w-2.5 fill-white text-white" />
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    ({p.reviews} Reviews)
                  </span>
                </div>

                <p className="line-clamp-2 min-h-[2.5rem] text-xs leading-snug text-foreground">
                  {p.title}
                </p>

                <p className="mt-2 text-sm font-extrabold text-foreground">
                  {p.price}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground line-through">
                    {p.mrp}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {p.off}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      
    </section>
   </div>
  );
}
