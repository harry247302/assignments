"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ScrollingBanners } from "./ScrollingBanners";
// import { ScrollingBanners } from "./ScrollingBanners";
// 
interface CityTab {
  id: string;
  label: string;
}

interface DeliveryCardItem {
  id: string;
  title: string;
  startingFrom: string;
  image: string;
}

interface BestsellerItem {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
  mrp: string;
  off: string;
}

function RailArrow({
  side,
  onClick,
  disabled,
}: {
  side: "left" | "right";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "absolute top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full",
        "bg-white shadow-md ring-1 ring-black/10 transition-colors hover:bg-slate-50",
        "disabled:opacity-40 lg:flex",
        side === "left" ? "left-1" : "right-1"
      )}
      aria-label={side === "left" ? "Scroll left" : "Scroll right"}
    >
      {side === "left" ? (
        <ChevronLeft className="h-5 w-5 text-slate-900" />
      ) : (
        <ChevronRight className="h-5 w-5 text-slate-900" />
      )}
    </button>
  );
}

export function CitiesDeliveryAndBestsellers() {
  const tabs: CityTab[] = useMemo(
    () => [
      { id: "delhi", label: "Delhi-NCR" },
      { id: "bengaluru", label: "Bengaluru" },
      { id: "chennai", label: "Chennai" },
      { id: "indore", label: "Indore" },
      { id: "chandigarh", label: "Chandigarh" },
      { id: "mumbai", label: "Mumbai" },
      { id: "kolkata", label: "Kolkata" },
      { id: "ahmedabad", label: "Ahmedabad" },
      { id: "hyderabad", label: "Hyderabad" },
      { id: "jaipur", label: "Jaipur" },
      { id: "pune", label: "Pune" },
      { id: "surat", label: "Surat" },
      { id: "lucknow", label: "Lucknow" },
      { id: "coimbatore", label: "Coimbatore" },
      { id: "vadodara", label: "Vadodara" },
    ],
    []
  );
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "delhi");

  const deliveryItems: DeliveryCardItem[] = useMemo(
    () => [
      {
        id: "d1",
        title: "Glucometers",
        startingFrom: "₹399",
        image:
          "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&h=450&fit=crop",
      },
      {
        id: "d2",
        title: "Angle Grinders",
        startingFrom: "₹979",
        image:
          "https://rukminim2.flixcart.com/image/1920/1920/xif0q/angle-grinder/q/6/5/4-inch-801-angle-grinder-heavy-motor-with-side-handle-advanced-original-imahn95z4nwdkbff.jpeg?q=90",
      },
      {
        id: "d3",
        title: "Test Strips & Accessories",
        startingFrom: "₹109",
        image:
          "https://images-na.ssl-images-amazon.com/images/I/51laOI48LOL._UL500_.jpg",
      },
      {
        id: "d4",
        title: "Impact Drills",
        startingFrom: "₹797",
        image:
          "https://images.unsplash.com/photo-1586864387789-628af9feed72?w=600&h=450&fit=crop",
      },
      {
        id: "d5",
        title: "Soldering Tool Kits",
        startingFrom: "₹335",
        image:
          "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&h=450&fit=crop",
      },
      {
        id: "d6",
        title: "Trimmers",
        startingFrom: "₹509",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjUsz4NgRof0aVg97AjtaE-Oav_ZQ-X1MC9Q&s",
      },
      {
        id: "d7",
        title: "Power Tool Kits",
        startingFrom: "₹546",
        image:
          "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQKrM8r2FG8hwu3khG-7DJkL929XEbvPd2yDOpC_nPFPYGIOrylvNrAyq-kNmDcmR4V3BEPnCZs1bJpDtq73MOQMmmvl0VvEh8_PipwBM4",
      },
      {
        id: "d8",
        title: "Power Tools Combo Kits",
        startingFrom: "₹1100",
        image:
          "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQKrM8r2FG8hwu3khG-7DJkL929XEbvPd2yDOpC_nPFPYGIOrylvNrAyq-kNmDcmR4V3BEPnCZs1bJpDtq73MOQMmmvl0VvEh8_PipwBM4",
      },
      {
        id: "d9",
        title: "Hearing Aids",
        startingFrom: "₹516",
        image:
          "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSWMhoQ7tZtCli1f1L2Pyt4fUbOOYjWjnIAZziv_xy_0DTjfpcyi1hGHX5YTwR9g5yNT4cfd63e-mVO54buTdhR3bF_p0r2c0xQEnsi-8Wrc7gUj6wDrytkcw",
      },
      {
        id: "d10",
        title: "Laser Printers",
        startingFrom: "₹4,999",
        image:
          "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=450&fit=crop",
      },
    ],
    []
  );

  const bestsellers: BestsellerItem[] = useMemo(
    () => [
      {
        id: "b1",
        title: "Fastrack Mart Stainless Steel Silver Chrome...",
        image:
          "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQXh2jcL5frBtMrJZVQ2h6O9QtkIIiaCanaiDV_EvysqB7o--2BF7TjTHIMt7BVGhqLBgZ5bkGQ1yLWQFed8JtTlhl7cuEfA4LyP54QqJaRpHMBF3FoziTF9w",
        rating: 4.5,
        reviews: 23,
        price: "₹269",
        mrp: "₹999",
        off: "73% OFF",
      },
      {
        id: "b2",
        title: "Vox V717 7.1 Channel Black Home Theater...",
        image:
          "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=900&h=650&fit=crop",
        rating: 4.5,
        reviews: 23,
        price: "₹2,059",
        mrp: "₹4,999",
        off: "58% OFF",
      },
      {
        id: "b3",
        title: "Eureka Forbes Quick Clean DX 1200W 2 Ltr...",
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&h=650&fit=crop",
        rating: 4.8,
        reviews: 41,
        price: "₹2,799",
        mrp: "₹4,499",
        off: "37% OFF",
      },
      {
        id: "b4",
        title: "Aqua Cam Full HD 2MP Mini PTZ Smart WiFi...",
        image:
          "https://images.unsplash.com/photo-1580894908361-967195033215?w=900&h=650&fit=crop",
        rating: 4.8,
        reviews: 9,
        price: "₹999",
        mrp: "₹3,299",
        off: "69% OFF",
      },
      {
        id: "b5",
        title: "Sumac 1.5HP Monoblock Force Water...",
        image:
          "https://rukminim2.flixcart.com/image/480/640/xif0q/water-pump/p/5/b/water-pump-force-1-5-50-sameer-original-imahhngt4e4ebzad.jpeg?q=90",
        rating: 4.8,
        reviews: 134,
        price: "₹4,145",
        mrp: "₹5,700",
        off: "27% OFF",
      },
      {
        id: "b6",
        title: "Onexsale 1923x1080P 600lm Yellow Mini HD...",
        image:
          "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=900&h=650&fit=crop",
        rating: 4.5,
        reviews: 2,
        price: "₹1,999",
        mrp: "₹4,999",
        off: "60% OFF",
      },
      {
        id: "b7",
        title: "Hico 1 Litre Seaweed Based Bio Stimulant...",
        image:
          "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=900&h=650&fit=crop",
        rating: 4.9,
        reviews: 27,
        price: "₹540",
        mrp: "₹650",
        off: "16% OFF",
      },
      {
        id: "b8",
        title: "Neptune 1500W 9pm Black & Red Multi...",
        image:
          "https://rukminim2.flixcart.com/image/480/640/xif0q/water-pump/p/5/b/water-pump-force-1-5-50-sameer-original-imahhngt4e4ebzad.jpeg?q=90",
        rating: 4.9,
        reviews: 55,
        price: "₹8,999",
        mrp: "₹12,999",
        off: "31% OFF",
      },
    ],
    []
  );

  const deliveryRef = useRef<HTMLDivElement>(null);
  const bestRef = useRef<HTMLDivElement>(null);
  const [dLeft, setDLeft] = useState(false);
  const [dRight, setDRight] = useState(true);
  const [bLeft, setBLeft] = useState(false);
  const [bRight, setBRight] = useState(true);

  const update = (
    el: HTMLDivElement | null,
    setLeft: (v: boolean) => void,
    setRight: (v: boolean) => void
  ) => {
    if (!el) return;
    setLeft(el.scrollLeft > 4);
    setRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scrollBy = (ref: React.RefObject<HTMLDivElement | null>, dir: "left" | "right") => {
    const el = ref.current;
    if (!el) return;
    const amt = Math.round(el.clientWidth * 0.85);
    el.scrollBy({ left: dir === "left" ? -amt : amt, behavior: "smooth" });
    setTimeout(() => {
      if (ref === deliveryRef) update(el, setDLeft, setDRight);
      if (ref === bestRef) update(el, setBLeft, setBRight);
    }, 220);
  };

  return (
    <section className="py-6">

      <ScrollingBanners />
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {tabs.map((t) => {
          const active = t.id === activeTab;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-[11px] font-semibold transition-colors",
                active
                  ? "border-secondary text-secondary"
                  : "border-border text-foreground hover:bg-muted"
              )}
              aria-pressed={active}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-md border bg-gray-00  border-border bg-card">
          {/* Grey title bar like reference */}
          <div className="flex items-center justify-between px-4 py-2.5">
            <p className="text-sm font-semibold text-white">
              Cities with 24-Hour Delivery
            </p>
            <button
              type="button"
              className="inline-flex items-center rounded-sm bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20 transition-colors hover:bg-white/15"
            >
              UPDATE
            </button>
          </div>

          {/* Tabs row */}


          {/* Delivery cards rail */}
          <div className="relative px-4 py-3">
            <RailArrow
              side="left"
              onClick={() => scrollBy(deliveryRef, "left")}
              disabled={!dLeft}
            />
            <RailArrow
              side="right"
              onClick={() => scrollBy(deliveryRef, "right")}
              disabled={!dRight}
            />

            <div
              ref={deliveryRef}
              onScroll={() => update(deliveryRef.current, setDLeft, setDRight)}
              className="flex gap-3 overflow-x-auto pb-1"
              style={{ scrollbarWidth: "none" }}
            >
              {deliveryItems.map((it) => (
                <Link
                  key={it.id}
                  href="#"
                  className="w-[120px] shrink-0 overflow-hidden rounded-md border border-border bg-white shadow-sm transition-shadow hover:shadow-md dark:bg-card"
                  aria-label={it.title}
                >
                  <div className="relative aspect-[4/3] bg-muted">
                    <img
                      src={it.image}
                      alt={it.title}
                      // fill
                      className="w-full h-full object-cover"
                      // sizes="10px"
                    />
                  </div>
                  <div className="px-2 py-2 text-center">
                    <p className="line-clamp-2 text-[11px] font-medium text-foreground">
                      {it.title}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      Starting From {it.startingFrom}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* BESTSELLERS */}

        </div>
        <div className="border-t bg-white mt-5 border-border">
          <div className="px-4 py-3">
            <h3 className="text-sm font-semibold tracking-wide text-foreground">
              BESTSELLERS
            </h3>
          </div>
          <div className="relative px-4 pb-4">
            <RailArrow
              side="left"
              onClick={() => scrollBy(bestRef, "left")}
              disabled={!bLeft}
            />
            <RailArrow
              side="right"
              onClick={() => scrollBy(bestRef, "right")}
              disabled={!bRight}
            />

            <div
              ref={bestRef}
              onScroll={() => update(bestRef.current, setBLeft, setBRight)}
              className="flex gap-4 overflow-x-auto pb-2"
              style={{ scrollbarWidth: "none" }}
            >
              {bestsellers.map((p) => (
                <Link
                  key={p.id}
                  href="#"
                  className="w-[190px] shrink-0 rounded-md border border-border bg-white p-3 shadow-sm transition-shadow hover:shadow-md dark:bg-card"
                  aria-label={p.title}
                >
                  <div className="relative mb-3 aspect-square overflow-hidden rounded-md bg-muted">
                    <img
                      src={p.image}
                      alt={p.title}
                      // fill
                      className="w-full h-full object-cover"
                      // sizes="190px"
                    />
                  </div>

                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {p.rating.toFixed(1)}
                      <Star className="h-3 w-3 fill-white text-white" />
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      ({p.reviews} Reviews)
                    </span>
                  </div>

                  <p className="line-clamp-2 text-xs text-foreground">{p.title}</p>

                  <div className="mt-2 flex items-end gap-2">
                    <p className="text-sm font-extrabold text-foreground">{p.price}</p>
                    <p className="text-[11px] text-muted-foreground line-through">
                      {p.mrp}
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {p.off}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Tab affects content later (kept for parity with reference UI) */}
        <div className="sr-only" aria-live="polite">
          Active city: {activeTab}
        </div>
      </div>
    </section>
  );
}

