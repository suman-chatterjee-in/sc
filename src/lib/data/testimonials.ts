export type Testimonial = {
  name: string;
  designation: string;
  initials: string;
  rating: number;
  review: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Klein",
    designation: "Owner, Boutique Retail Business",
    initials: "SK",
    rating: 5,
    review:
      "The business consulting sessions helped me see where I was leaving money on the table. Within two months of implementing the changes, our repeat customer rate was up noticeably and I finally had a pricing structure that made sense.",
  },
  {
    name: "Priya Nair",
    designation: "COO, Regional Logistics Firm",
    initials: "PN",
    rating: 5,
    review:
      "The process redesign was pragmatic. No rip-and-replace, just a clear-eyed look at where our workflow was actually breaking down. Lead times improved within the first quarter.",
  },
  {
    name: "Marcus Reid",
    designation: "Senior Operations Manager",
    initials: "MR",
    rating: 5,
    review:
      "My resume had been rejected by ATS systems for months without me knowing why. The rewrite was strategic, not cosmetic, and I had two interviews scheduled within two weeks.",
  },
  {
    name: "Aisha Bello",
    designation: "Career Changer, Operations to Product",
    initials: "AB",
    rating: 5,
    review:
      "The interview coaching gave me a framework I still use today. It wasn't generic advice: every session was built around the actual roles I was targeting.",
  },
  {
    name: "Tom Whitaker",
    designation: "Founder, Renewable Energy Startup",
    initials: "TW",
    rating: 5,
    review:
      "Our logo needed to work on everything from an app icon to a storefront sign. What we got was simple, distinctive, and held up at every size we tested.",
  },
  {
    name: "Elena Castillo",
    designation: "Creative Director, Independent Studio",
    initials: "EC",
    rating: 4,
    review:
      "The new site finally loads as fast as our work deserves. The case-study template made it easy for the whole team to keep publishing without touching code.",
  },
];
