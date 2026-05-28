import type { LucideIcon } from "lucide-react";

export interface TopActionItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface SecondaryLink {
  id: string;
  label: string;
  href: string;
}

export interface DropdownItem {
  id: string;
  label: string;
  href: string;
}

