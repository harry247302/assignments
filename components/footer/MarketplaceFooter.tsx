import Link from "next/link";
import {
  Camera,
  Globe2,
  Link2,
  MessageCircle,
  Play,
  Puzzle,
  Share2,
} from "lucide-react";

const footerColumns = [
  {
    title: "Help",
    links: [
      // { label: "Help Center", href: "/help" },
      { label: "chat", href: "/chat" },
      { label: "Order Tracking", href: "/orders" },
      { label: "Return & Refund", href: "/refunds" },
      { label: "Buying Guide", href: "/report" },
    ],
  },
  {
    title: "Payments and protections",
    links: [
      { label: "Safe and easy payments", href: "/payments" },
      { label: "Money-back policy", href: "/money-back" },
      { label: "On-time shipping", href: "/shipping" },
      { label: "After-sales protections", href: "/after-sales" },
      { label: "Product monitoring services", href: "/monitoring" },
    ],
  },
  {
    title: "Source on globalb2bmart.com",
    links: [
      { label: "Request for Quotation", href: "/rfq" },
      { label: "Membership program", href: "/membership" },
      { label: "Sales tax and VAT", href: "/tax" },
      { label: "B2B Trade Reads", href: "/reads" },
    ],
  },
  {
    title: "Sell on globalb2bmart.com",
    links: [
      { label: "Start selling", href: "/sell" },
      { label: "Seller Central", href: "/seller-central" },
      { label: "Become a Verified Supplier", href: "/verified-supplier" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Download the app for suppliers", href: "/supplier-app" },
    ],
  },
  {
    title: "Get to know us",
    links: [
      { label: "About globalb2bmart.com", href: "/about" },
      { label: "Corporate responsibility", href: "/responsibility" },
      { label: "News center", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: Share2 },
  { label: "LinkedIn", href: "#", icon: Link2 },
  { label: "Twitter", href: "#", icon: MessageCircle },
  { label: "Instagram", href: "#", icon: Camera },
  { label: "YouTube", href: "#", icon: Play },
];

const paymentBadges = [
  "VISA",
  "Mastercard",
  "Maestro",
  "AMEX",
  "PayPal",
  "Apple Pay",
  "Google Pay",
  "UPI",
  "Secure Pay",
];

const affiliateLinks = [
  "GlobalMart Wholesale",
  "1688 Supply",
  "TradeHub",
  "PaySecure",
  "LogiFast",
  "SourceDirect",
  "B2B Express",
];

const legalLinks = [
  { label: "Policies and rules", href: "/policies" },
  { label: "Legal Notice", href: "/legal" },
  { label: "Product Listing Policy", href: "/listing-policy" },
  { label: "Intellectual Property Protection", href: "/ip" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Integrity Compliance", href: "/compliance" },
];

export function MarketplaceFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white text-foreground dark:bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
        {/* Link columns */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-bold text-foreground">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stay connected */}
        <div className="mt-8 border-t border-border pt-6">
          <p className="mb-3 text-sm font-bold text-foreground">Stay Connected</p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Payment badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-6">
          {paymentBadges.map((badge) => (
            <span
              key={badge}
              className="rounded border border-border bg-muted/40 px-3 py-1.5 text-[10px] font-bold tracking-wide text-muted-foreground"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Promo + app download */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Add <span className="font-semibold text-foreground">globalb2bmart.com</span> to
              Chrome
            </p>
            <Link
              href="https://globalb2bmart.com"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <Puzzle className="h-4 w-4" />
              <Globe2 className="h-4 w-4" />
              globalb2bmart.com
            </Link>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Trade on the go with the{" "}
              <span className="font-semibold text-foreground">globalb2bmart.com</span> app
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="#"
                className="inline-flex items-center rounded-md border border-border bg-black px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Download on the App Store
              </a>
              <a
                href="#"
                className="inline-flex items-center rounded-md border border-border bg-black px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                GET IT ON Google Play
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom grey strip */}
      <div className="border-t border-border bg-[#f0f2f5] dark:bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-muted-foreground">
            {affiliateLinks.map((name, i) => (
              <span key={name} className="inline-flex items-center">
                <Link href="#" className="hover:text-secondary hover:underline">
                  {name}
                </Link>
                {i < affiliateLinks.length - 1 && (
                  <span className="mx-2 text-border" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-xs text-muted-foreground">
            {legalLinks.map((link, i) => (
              <span key={link.href} className="inline-flex items-center">
                <Link href={link.href} className="hover:text-secondary hover:underline">
                  {link.label}
                </Link>
                {i < legalLinks.length - 1 && (
                  <span className="ml-3 hidden text-border sm:inline" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            © 1999-{year} globalb2bmart.com. All rights reserved. | ICP Registration |
            Value-added Telecom License | Cross-border Data Compliance
          </p>
        </div>
      </div>
    </footer>
  );
}
