export type PortfolioSlot = {
  id: string;
  src: string;
  label: string;
};

export const hoardingSlots: PortfolioSlot[] = Array.from({ length: 13 }, (_, i) => ({
  id: `banner-b${i + 1}`,
  src: `/photos/banners/b${i + 1}.jpeg`,
  label: `Prime hoarding location ${i + 1}`,
}));

export type LocationCard = {
  id: string;
  name: string;
  medias: string;
  src: string;
};

export const locationCards: LocationCard[] = [
  { id: "pcmc", name: "PCMC", medias: "48+", src: "/photos/banners/b1.jpeg" },
  { id: "pune-city", name: "Pune City", medias: "36+", src: "/photos/banners/b3.jpeg" },
  { id: "hinjewadi", name: "Hinjewadi", medias: "22+", src: "/photos/banners/b5.jpeg" },
  { id: "wakad", name: "Wakad", medias: "18+", src: "/photos/banners/b7.jpeg" },
  { id: "express-highway", name: "Express Highway", medias: "15+", src: "/photos/banners/b9.jpeg" },
  { id: "talegaon", name: "Talegaon", medias: "12+", src: "/photos/banners/b10.jpeg" },
];

export const activitySlots: PortfolioSlot[] = [
  {
    id: "activity-1",
    src: "/photos/activity/activity.jpeg",
    label: "Team activity & on-ground engagement",
  },
  {
    id: "activity-2",
    src: "/photos/activity/activity-2.jpeg",
    label: "Outdoor media operations in the field",
  },
];

export const wishSlots: PortfolioSlot[] = [
  { id: "wish-1", src: "/photos/wishes/wish.jpeg", label: "Festive campaign creative" },
  { id: "wish-2", src: "/photos/wishes/w2.jpeg", label: "Seasonal brand wish creative" },
  { id: "wish-3", src: "/photos/wishes/w3.jpeg", label: "Festival outdoor creative" },
  { id: "wish-4", src: "/photos/wishes/w4.jpeg", label: "Holiday brand communication" },
];

export const officeSlots: PortfolioSlot[] = [
  { id: "office-people", src: "/photos/office/office-people.jpeg", label: "Our team at the Akurdi office" },
  { id: "office-desk", src: "/photos/office/office-desk.jpeg", label: "Client consultation desk" },
  { id: "office-sitting", src: "/photos/office/office-sitting.jpeg", label: "Office workspace" },
  { id: "office-seating", src: "/photos/office/office-seating.jpeg", label: "Meeting & planning area" },
  { id: "office-logo", src: "/photos/office/office-logo.jpeg", label: "Dhirendra Media office branding" },
];
