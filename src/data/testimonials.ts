export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  source: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "swati-gupta",
    quote:
      "Dhirendra Media do outdoor advertising with tie-ups of many agencies in PCMC, Pune City, Talegaon, Hinjewadi, Express Highway & much more. They offer a wide range of outdoor advertising formats.",
    author: "Swati Gupta",
    source: "Google Review",
  },
  {
    id: "dinesh-prasad",
    quote:
      "Dhirendra is the number one outdoor advertising company in Pune. Best at building brand image through outdoor advertising. A company one can trust — they deliver what they offer.",
    author: "Dinesh Prasad",
    source: "Google Review",
  },
];
