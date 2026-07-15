export type HoardingType = "Illuminated" | "Non-illuminated";
export type Availability = "Available" | "Booked" | "Coming soon";

export type Hoarding = {
  id: string;
  name: string;
  area: string;
  size: string;
  type: HoardingType;
  availability: Availability;
  priceRange: string;
  trafficNote: string;
  photoSlot: string;
  photoSrc: string;
};

export const hoardings: Hoarding[] = [
  {
    id: "kalewadi-chowk-01",
    name: "Kalewadi Main Chowk Board",
    area: "Kalewadi",
    size: "20 × 10 ft",
    type: "Illuminated",
    availability: "Available",
    priceRange: "₹18,000 – ₹25,000 / month",
    trafficNote: "High footfall junction near market road",
    photoSlot: "hoarding-kalewadi-chowk",
    photoSrc: "/photos/banners/b1.jpeg",
  },
  {
    id: "wakad-bridge-02",
    name: "Wakad Bridge Approach",
    area: "Wakad",
    size: "40 × 20 ft",
    type: "Illuminated",
    availability: "Available",
    priceRange: "₹45,000 – ₹60,000 / month",
    trafficNote: "Prime visibility on Hinjewadi-bound traffic",
    photoSlot: "hoarding-wakad-bridge",
    photoSrc: "/photos/banners/b3.jpeg",
  },
  {
    id: "akurdi-station-03",
    name: "Akurdi Station Road",
    area: "Akurdi",
    size: "20 × 10 ft",
    type: "Non-illuminated",
    availability: "Available",
    priceRange: "₹12,000 – ₹16,000 / month",
    trafficNote: "Daily commuter stretch near railway access",
    photoSlot: "hoarding-akurdi-station",
    photoSrc: "/photos/banners/b2.jpeg",
  },
  {
    id: "chinchwad-gaothan-04",
    name: "Chinchwad Gaothan Crossing",
    area: "Chinchwad",
    size: "30 × 15 ft",
    type: "Illuminated",
    availability: "Booked",
    priceRange: "₹28,000 – ₹35,000 / month",
    trafficNote: "Dense local traffic, strong evening visibility",
    photoSlot: "hoarding-chinchwad-gaothan",
    photoSrc: "/photos/banners/b4.jpeg",
  },
  {
    id: "nigdi-d-mart-05",
    name: "Nigdi D-Mart Corridor",
    area: "Nigdi",
    size: "20 × 10 ft",
    type: "Non-illuminated",
    availability: "Available",
    priceRange: "₹14,000 – ₹19,000 / month",
    trafficNote: "Retail & residential catchment area",
    photoSlot: "hoarding-nigdi-dmart",
    photoSrc: "/photos/banners/b5.jpeg",
  },
  {
    id: "thergaon-phata-06",
    name: "Thergaon Phata Board",
    area: "Thergaon",
    size: "30 × 10 ft",
    type: "Illuminated",
    availability: "Available",
    priceRange: "₹22,000 – ₹30,000 / month",
    trafficNote: "Key connector between Kalewadi and Wakad",
    photoSlot: "hoarding-thergaon-phata",
    photoSrc: "/photos/banners/b6.jpeg",
  },
  {
    id: "bhosari-midc-07",
    name: "Bhosari MIDC Gate Road",
    area: "Bhosari",
    size: "40 × 20 ft",
    type: "Illuminated",
    availability: "Coming soon",
    priceRange: "₹40,000 – ₹55,000 / month",
    trafficNote: "Industrial workforce & logistics traffic",
    photoSlot: "hoarding-bhosari-midc",
    photoSrc: "/photos/banners/b7.jpeg",
  },
  {
    id: "pimple-saudagar-08",
    name: "Pimple Saudagar Link Road",
    area: "Pimple Saudagar",
    size: "20 × 10 ft",
    type: "Non-illuminated",
    availability: "Available",
    priceRange: "₹16,000 – ₹22,000 / month",
    trafficNote: "Residential + commercial mixed traffic",
    photoSlot: "hoarding-pimple-saudagar",
    photoSrc: "/photos/banners/b8.jpeg",
  },
];
