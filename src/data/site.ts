export const site = {
  shortName: "Dhirendra Media",
  name: "Dhirendra Outdoor Media Solutions Pvt. Ltd.",
  legalName: "Dhirendra Outdoor Media Solutions Pvt. Ltd.",
  tagline: "Pune's Trusted Outdoor Media Partner — 120+ Hoardings, 500+ Brands",
  founded: 2017,
  stats: [
    { value: "120+", label: "Hoardings across Pune" },
    { value: "500+", label: "Brands Served" },
    { value: "7+", label: "Years in Business" },
    { value: "8+", label: "Cities & Zones Covered" },
  ],
  contact: {
    phone: "098500 68999",
    phoneTel: "+919850068999",
    whatsapp: "919850068999",
    instagram: "@dhirendraoutdoormedia",
    instagramUrl: "https://www.instagram.com/dhirendraoutdoormedia",
    hours: {
      weekdays: "Monday to Saturday — 9:30 AM to 7:00 PM",
      sunday: "Sunday: Closed",
      short: "Mon–Sat: 9:30 AM – 7:00 PM | Sunday: Closed",
    },
    addressLines: [
      "169/2, Shah Chamber, 2nd Floor",
      "Above Central Bank of India",
      "Khandoba Mala, Akurdi",
      "Pune, Maharashtra 411035",
    ],
    addressFull:
      "169/2, Shah Chamber, 2nd Floor, Above Central Bank of India, Khandoba Mala, Akurdi, Pune 411035",
  },
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=169%2F2+Shah+Chamber+Khandoba+Mala+Akurdi+Pune+411035&hl=en&z=16&output=embed",
  coverage: [
    "PCMC",
    "Pune City",
    "Hinjewadi",
    "Talegaon",
    "Express Highway",
    "Akurdi",
    "Chinchwad",
    "Pimpri",
    "Wakad",
    "Chakan",
  ],
  about: [
    "Dhirendra Outdoor Media Solutions Pvt. Ltd. was founded in 2017 with a single mission: to give every brand in Pune a powerful, unmissable outdoor presence. Over the past 7+ years, we have built one of PCMC's most trusted OOH networks — with 120+ owned hoarding sites spanning Pune city, PCMC, Hinjewadi, Talegaon, Express Highway, and beyond.",
    "We have helped 500+ brands — from local businesses to national companies — build visibility through hoardings, kiosks, gantries, bus shelters, and transit media. As we grow, we are adding digital marketing and event management to our suite, making us a complete brand solutions partner for our clients.",
    "Our office is in Akurdi, Pune — right in the heart of PCMC — and we work closely with our clients to plan, execute, and deliver campaigns that get noticed.",
  ],
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const quoteWhatsAppMessage =
  "Hi, I'm interested in outdoor advertising with Dhirendra Media. Please share location options and rates.";
