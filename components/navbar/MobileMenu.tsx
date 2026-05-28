"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight,
  HelpCircle,
  LayoutGrid,
  MessagesSquare,
  ShoppingBasket,
  SquarePen,
  X,
} from "lucide-react";

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const primary = [
  { label: "Post My RFQ", icon: SquarePen, href: "#" },
  { label: "Messages", icon: MessagesSquare, href: "#" },
  { label: "Inquiry Basket", icon: ShoppingBasket, href: "#" },
  { label: "Help", icon: HelpCircle, href: "#" },
];

const secondary = [
  { label: "SourcingAI", href: "#" },
  { label: "Secured Trading Service", href: "#" },
  { label: "Video Channel", href: "#" },
  { label: "Top-ranking Products", href: "#" },
];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
            className="fixed left-0 top-0 z-50 flex h-dvh w-[min(360px,86vw)] flex-col bg-background shadow-2xl"
            aria-label="Mobile menu"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <LayoutGrid className="h-5 w-5 text-secondary" />
                <span className="text-sm font-semibold text-foreground">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-3">
                {primary.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={onClose}
                      className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-3 py-4 text-center transition-colors hover:bg-muted"
                    >
                      <Icon className="mb-2 h-5 w-5 text-secondary" />
                      <span className="text-xs font-semibold text-foreground">
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Explore
                </p>
                <div className="space-y-1">
                  {secondary.map((l) => (
                    <Link
                      key={l.label}
                      href={l.href}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {l.label}
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border p-4">
              <Link
                href="#"
                onClick={onClose}
                className="block w-full rounded-md bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Sign in
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

