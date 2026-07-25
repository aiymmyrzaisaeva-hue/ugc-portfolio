// All copy on the site lives here. Most fields are filled in with real
// content already — search for [bracketed] placeholders for what's left.

export const creator = {
  name: "Aiymmyrza Isaeva",
  role: "UGC Creator",
  location: "New York City, NY",
  email: "aiymmyrzaisaeva@gmail.com",
  photoAlt: "Portrait of Aiymmyrza Isaeva",
  photoUrl: "/images/image1.png",
  bullets: [
    "Bilingual creator — English & Russian",
    "Based in New York City",
    "Built a 30K-follower personal-brand audience",
    "Helping others gain +5K followers in 5 weeks",
  ],
  pitch:
    "You're not paying for videos alone — you're paying for a creative partner who has built audiences from zero and knows what makes people stop scrolling.",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/aiymmyrza_isaeva/", icon: "instagram" },
    { label: "TikTok", href: "https://www.tiktok.com/@aiymmyrza.isaeva", icon: "tiktok" },
    { label: "Threads", href: "https://www.threads.com/@aiymmyrzaisaeva", icon: "threads" },
  ],
} as const;

// The one clean, honest proof chip shown in the hero — a single attributed
// result, not a generic engagement stat.
export const proofHighlight = {
  label: "Glissit campaign",
  detail: "2K likes · 44K views on one branded video",
};

export const analytics = {
  eyebrow: "Campaign Spotlight",
  brand: "Glissit",
  headline: "One branded video, real results",
  note: "UGC ad for Glissit, a language-learning SaaS, posted on the creator's Russian-language account.",
  stats: [
    { label: "Views", value: "44K" },
    { label: "Likes", value: "2K" },
  ],
};

export type Video = {
  id: string;
  title: string;
  tag: string;
  durationLabel: string;
  /** Public path to the video file, e.g. public/videos/video1.mp4 -> /videos/video1.mp4 */
  videoUrl: string;
  /** Only set for videos with confirmed, posted, real results. */
  result?: string;
};

// Example / concept reel — not posted, no real stats. Add or remove entries
// here; the grid reflows automatically. Drop each file at public/videos/videoN.mp4.
export const videos: Video[] = [
  {
    id: "v1",
    title: "[Example: product demo]",
    tag: "Product demo",
    durationLabel: "0:30",
    videoUrl: "/videos/video1.mp4",
  },
  {
    id: "v2",
    title: "[Example: product demo]",
    tag: "Product demo",
    durationLabel: "0:22",
    videoUrl: "/videos/video2.mp4",
  },
  {
    id: "v3",
    title: "[Example: product demo]",
    tag: "Product demo",
    durationLabel: "0:20",
    videoUrl: "/videos/video3.mp4",
  },
  {
    id: "v4",
    title: "[Example: strong hook]",
    tag: "Strong hook",
    durationLabel: "0:15",
    videoUrl: "/videos/video4.mp4",
  },
];

// The real, posted Glissit brand-deal videos (from the creator's Russian
// account) — the only entries with confirmed, real results.
export const glissitVideos: Video[] = [
  {
    id: "g1",
    title: "Glissit — feature demo",
    tag: "SaaS",
    durationLabel: "0:30",
    videoUrl: "/videos/video-glissit-1.mp4",
    result: "2K likes · 44K views",
  },
  {
    id: "g2",
    title: "Glissit — talking head",
    tag: "Talking head",
    durationLabel: "0:25",
    videoUrl: "/videos/video-glissit-2.mp4",
    result: "350 likes · 11K views",
  },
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

export type ServiceItem = string | { text: string; subItems: string[] };

export const services = {
  heading: "Services and Packages",
  note: "*contact for rates and influencer collaborations",
  intro: "UGC video scripting, filming, and editing",
  core: [
    "Concept and script",
    "UGC photos*",
    "Hook/CTA iterations*",
    "Product showcasing & unboxing",
    "Testimonials and reviews",
    "Demonstrations and tutorials",
    "Raw footage*",
    'Product-related "tips and tricks"',
    "Script-reads",
  ] as ServiceItem[],
  addOnsHeading: "Add-ons",
  addOns: [
    { text: "Usage rights", subItems: ["paid ads", "full rights"] },
    "Raw footage",
    "Hook, CTA, and restructured variations",
    "Aspect ratio resizing",
    "Done-for-you content",
    "Exclusivity",
    "Refilms",
    "UGC + product photography",
  ] as ServiceItem[],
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

export const footer = {
  heading: "Let's kick off a great partnership!",
  email: creator.email,
};
