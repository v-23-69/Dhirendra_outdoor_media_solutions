export const images = {
  logos: {
    withTitle: "/logos/logo-with-title.png",
    iconOnly: "/logos/logo-only.png",
  },
  hero: "/photos/hero-bg.jpeg",
  heroAlt: "/photos/hero-bg-alt.jpeg",
  office: {
    people: "/photos/office/office-people.jpeg",
    desk: "/photos/office/office-desk.jpeg",
    logo: "/photos/office/office-logo.jpeg",
    seating: "/photos/office/office-seating.jpeg",
    sitting: "/photos/office/office-sitting.jpeg",
  },
  banners: Array.from({ length: 13 }, (_, i) => `/photos/banners/b${i + 1}.jpeg`),
  activity: [
    "/photos/activity/activity.jpeg",
    "/photos/activity/activity-2.jpeg",
  ],
  wishes: [
    "/photos/wishes/wish.jpeg",
    "/photos/wishes/w2.jpeg",
    "/photos/wishes/w3.jpeg",
    "/photos/wishes/w4.jpeg",
  ],
} as const;
