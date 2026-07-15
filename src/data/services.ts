import type { LucideIcon } from "lucide-react";
import {
  LayoutGrid,
  Signpost,
  Construction,
  Bus,
  Route,
  PartyPopper,
  Palette,
  Share2,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "billboard-hoarding",
    title: "Billboard & Hoarding Advertising",
    description:
      "Large-format hoardings at prime, high-traffic locations across Pune and PCMC for maximum brand visibility.",
    icon: LayoutGrid,
  },
  {
    id: "kiosk-branding",
    title: "Kiosk Branding",
    description:
      "Hyper-local street and pole-mounted kiosk displays to target specific neighborhoods and commercial zones.",
    icon: Signpost,
  },
  {
    id: "gantry-advertising",
    title: "Gantry Advertising",
    description:
      "Massive overhead billboard structures spanning major roads and highways — impossible to miss.",
    icon: Construction,
  },
  {
    id: "bus-shelters",
    title: "Bus Stop Shelters & Bus Panels",
    description:
      "Capture daily commuters with strategic ad placements on bus shelters and bus panels across the city.",
    icon: Bus,
  },
  {
    id: "transit-ambient",
    title: "Transit & Ambient Media",
    description:
      "Ads across street furniture and key transit corridors for continuous brand exposure throughout the day.",
    icon: Route,
  },
  {
    id: "event-marketing",
    title: "Event & Experiential Marketing",
    description:
      "Corporate promotions, exhibitions, and on-ground brand activation events that create real connections.",
    icon: PartyPopper,
  },
  {
    id: "brand-creative",
    title: "Brand Identity & Creative Campaigns",
    description:
      "End-to-end creative design and placement — from brand mark to full outdoor campaign rollout.",
    icon: Palette,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Expanding into social media marketing and digital brand strategy to complement your outdoor campaigns.",
    icon: Share2,
  },
];
