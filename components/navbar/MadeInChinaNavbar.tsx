"use client";

import { useState } from "react";
import { TopNavbar } from "@/components/navbar/TopNavbar";
import { MainNavbar } from "@/components/navbar/MainNavbar";
import { MobileMenu } from "@/components/navbar/MobileMenu";
import { useScrollShadow } from "@/hooks/useScrollShadow";
import { cn } from "@/lib/cn";

export function MadeInChinaNavbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollShadow(6);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        scrolled && "shadow-md shadow-black/5 dark:shadow-black/20"
      )}
    >
      <TopNavbar onOpenMobileMenu={() => setOpen(true)} />
      <MainNavbar />
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

