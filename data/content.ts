// All copy on the site lives here. Replace the placeholder values with your
// own — the layout is built to handle longer or shorter content gracefully.

export const creator = {
  name: "Your Name",
  role: "UGC Creator",
  location: "Los Angeles, CA",
  email: "you@example.com",
  photoAlt: "Portrait of Your Name",
  bullets: [
    "[Add a fun fact about you]",
    "[Add a niche or interest, e.g. Fitness enthusiast]",
    "[Add another interest]",
    "[Languages you speak]",
  ],
  pitch:
    "You're not paying for videos alone, you're paying for a strategic creative partner focused on performance and results.",
  socials: [
    { label: "TikTok", href: "#", icon: "tiktok" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "X", href: "#", icon: "x" },
  ],
} as const;

export const statPills = [
  { icon: "heart", value: "31.7K" },
  { icon: "chat", value: "340" },
  { icon: "bookmark", value: "697" },
] as const;

export const viewsStat = {
  label: "Views",
  value: "236,382",
};

export const dashboardHighlight = {
  label: "Professional dashboard",
  detail: "2.3M views in the last 30 days",
};

export const trustedBy = {
  heading: "Trusted by 40+ brands",
  brands: [
    "Brand One",
    "Brand Two",
    "Brand Three",
    "Brand Four",
    "Brand Five",
    "Brand Six",
  ],
};

export const analytics = {
  handle: "@yourhandle",
  followers: "23K+ community",
  growthNote: "Grew community from 100 → 23K within 150 days",
};

export type Video = {
  id: string;
  title: string;
  tag: string;
  durationLabel: string;
};

// Add or remove entries here — the grid reflows automatically.
export const videos: Video[] = [
  { id: "v1", title: "[Video title 1]", tag: "Strong hook", durationLabel: "0:15" },
  { id: "v2", title: "[Video title 2]", tag: "Talking head", durationLabel: "0:22" },
  { id: "v3", title: "[Video title 3]", tag: "Product demo", durationLabel: "0:30" },
  { id: "v4", title: "[Video title 4]", tag: "SaaS", durationLabel: "0:18" },
  { id: "v5", title: "[Video title 5]", tag: "Testimonial", durationLabel: "0:25" },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "[Add a client testimonial about working with you and the results they saw.]",
    name: "[Client Name]",
    role: "[Company]",
  },
  {
    id: "t2",
    quote:
      "[Add another testimonial highlighting your reliability, creativity, or turnaround time.]",
    name: "[Client Name]",
    role: "[Company]",
  },
  {
    id: "t3",
    quote:
      "[Add a third testimonial focused on the performance of the content.]",
    name: "[Client Name]",
    role: "[Company]",
  },
];

export const services = {
  heading: "Services and Packages",
  note: "*contact for rates and influencer collaborations",
  core: [
    "UGC video scripting, filming, and editing",
    "Concept and script",
    "UGC photos*",
    "Hook/CTA iterations*",
    "Product showcasing & unboxing",
    "Testimonials and reviews",
    "Demonstrations and tutorials",
    "Raw footage*",
    "Product-related tips and tricks",
    "Script reads",
  ],
  addOns: [
    "Usage rights (paid ads, full rights)",
    "Raw footage",
    "Hook, CTA, and restructured variations",
    "Aspect ratio resizing",
    "Done-for-you content",
    "Exclusivity",
    "Refilms",
    "UGC + product photography",
  ],
  addOnsNote: "*requires additional fees",
};

export type Package = {
  id: string;
  name: string;
  concepts: string;
  hooks: string;
  ctas: string;
  totalDeliverables: string;
};

export const packages: Package[] = [
  {
    id: "p1",
    name: "Ad Tester #1",
    concepts: "2",
    hooks: "3",
    ctas: "2",
    totalDeliverables: "6",
  },
  {
    id: "p2",
    name: "Ad Tester #2",
    concepts: "3",
    hooks: "4",
    ctas: "3",
    totalDeliverables: "10",
  },
];

export const packagesNote = "30 days paid ad usage rights included";

export const photography = {
  heading: "Photography",
  detail: "Lifestyle + product photography",
};

export const footer = {
  heading: "Let's kick off a great partnership!",
  email: creator.email,
};
