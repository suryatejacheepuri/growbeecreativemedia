export type LogoAsset = {
  /** Public path without extension (serves .avif, .webp, .jpg) */
  base: string;
  width: number;
  height: number;
};

export const siteConfig = {
  name: "Growbee Creative Media",
  shortName: "Growbee",
  tagline: "Creative media for brands that want to be remembered.",
  description:
    "Growbee Creative Media is a digital marketing and creative studio for brands across industries—social strategy, content production, photography, reels, and visual identity on Instagram and beyond.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://growbeecreativemedia.com",
  locale: "en_IN",
  brandLogo: {
    base: "/logos/growbee",
    width: 512,
    height: 389,
  } satisfies LogoAsset,
  contacts: {
    phone: "+917396933746",
    phoneDisplay: "+91 73969 33746",
    whatsapp: "https://wa.me/917396933746",
    email: "growbeecreativemedias@gmail.com",
    instagram: "https://www.instagram.com/growbee_creativemedia/",
    instagramHandle: "growbee_creativemedia",
  },
  /** Growbee studio feed preview (not a portfolio case study) */
  studioFeedPreview: {
    name: "Growbee Creative Media",
    instagram: "https://www.instagram.com/growbee_creativemedia/",
    instagramHandle: "growbee_creativemedia",
    theme: {
      background: "#1c1917",
      foreground: "#faf8f4",
      accent: "#f59e0b",
    },
  },
} as const;

export type ClientSlug =
  | "rayudu-gari-military-hotel"
  | "zeeshan-rajahmundry"
  | "fisherman-catch"
  | "andhra-military-hotel";

export type PortfolioClient = {
  slug: ClientSlug;
  name: string;
  category: string;
  instagram: string;
  /** Public Instagram username (no @) */
  instagramHandle: string;
  logo: LogoAsset;
  featured: boolean;
  relationshipNote?: string;
  /** Official post permalinks for lazy embeds — omit or leave empty unless verified */
  instagramPostEmbeds?: readonly string[];
  theme: {
    background: string;
    foreground: string;
    accent: string;
    fontDisplay: string;
  };
  summary: string;
  focus: string[];
};

export const clients: PortfolioClient[] = [
  {
    slug: "rayudu-gari-military-hotel",
    name: "Rayudu Gari Military Hotel",
    category: "Military hotel · Andhra cuisine",
    instagram: "https://www.instagram.com/rayudugari_militaryhotel/",
    instagramHandle: "rayudugari_militaryhotel",
    logo: { base: "/logos/rayudu-gari-military-hotel", width: 512, height: 386 },
    featured: true,
    theme: {
      background: "#1c1a14",
      foreground: "#f2ead8",
      accent: "#8b7355",
      fontDisplay: "var(--font-syne)",
    },
    summary:
      "Bold, appetite-led visuals for a military hotel known for hearty Andhra plates and late-night crowds.",
    focus: [
      "Food-forward photography direction",
      "Instagram feed rhythm for daily specials",
      "Reels that capture kitchen energy and portion pride",
    ],
  },
  {
    slug: "zeeshan-rajahmundry",
    name: "Zeeshan Foods",
    category: "Food · Rajahmundry",
    instagram: "https://www.instagram.com/zeeshanfoods/",
    instagramHandle: "zeeshanfoods",
    logo: { base: "/logos/zeeshan-rajahmundry", width: 512, height: 407 },
    featured: true,
    theme: {
      background: "#0f1419",
      foreground: "#e8f0f7",
      accent: "#4a9fd4",
      fontDisplay: "var(--font-syne)",
    },
    summary:
      "Warm, appetite-led Instagram for Zeeshan Foods—plated heroes and Rajahmundry flavor with a clean, trustworthy grid.",
    focus: [
      "Food-forward photography and plating rhythm",
      "Consistent color grade across posts",
      "Story-first formats for offers and timings",
    ],
  },
  {
    slug: "fisherman-catch",
    name: "Fisherman Catch",
    category: "Seafood · Coastal dining",
    instagram: "https://www.instagram.com/fishermencatchofficial/",
    instagramHandle: "fishermencatchofficial",
    logo: { base: "/logos/fisherman-catch", width: 512, height: 388 },
    featured: true,
    theme: {
      background: "#061018",
      foreground: "#dff4ff",
      accent: "#2ec4b6",
      fontDisplay: "var(--font-syne)",
    },
    summary:
      "Ocean-deep palettes and glinting highlights for a seafood brand where freshness is the headline.",
    focus: [
      "Macro detail on catch and platters",
      "Coastal motion in short-form video",
      "Menu launches with strong typographic hooks",
    ],
  },
  {
    slug: "andhra-military-hotel",
    name: "Andhra Military Hotel",
    category: "Military hotel · Regional",
    instagram: "https://www.instagram.com/andhramilitaryhotel1/",
    instagramHandle: "andhramilitaryhotel1",
    logo: { base: "/logos/andhra-military-hotel", width: 512, height: 398 },
    featured: false,
    relationshipNote:
      "Portfolio entry reflects confirmed Growbee collaboration only; we do not publish performance claims or testimonials unless supplied by the client.",
    theme: {
      background: "#1a100c",
      foreground: "#ffe8d6",
      accent: "#e85d04",
      fontDisplay: "var(--font-syne)",
    },
    summary:
      "Warm spice tones and hand-painted textures for another military hotel identity in the Andhra tradition.",
    focus: [
      "Heritage cues without cliché",
      "Plate compositions for thali and biryani heroes",
      "Collaboration aligned to the brand's existing voice",
    ],
  },
];

export type ServiceSlug =
  | "brand-strategy"
  | "visual-identity"
  | "social-media-management"
  | "content-creation"
  | "photography"
  | "videography-reels"
  | "paid-social"
  | "community-management"
  | "hospitality-marketing"
  | "campaign-production"
  | "creative-direction"
  | "analytics-reporting";

export type Service = {
  slug: ServiceSlug;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    short: "Clarify who you are before the camera rolls.",
    description:
      "We align positioning, audience, and tone so every post feels intentional—not random uploads.",
    deliverables: [
      "Positioning workshop",
      "Tone and messaging guides",
      "Content pillar map",
    ],
  },
  {
    slug: "visual-identity",
    title: "Visual Identity",
    short: "A look that reads in one scroll.",
    description:
      "Color, type, and layout systems tuned for Instagram grids, stories, and campaign bursts.",
    deliverables: [
      "Palette and type pairing",
      "Grid and story templates",
      "Asset usage rules",
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    short: "Consistent presence, handled end to end.",
    description:
      "Planning, publishing, and platform hygiene so your channels stay active and on-brand.",
    deliverables: [
      "Editorial calendar",
      "Scheduling and publishing",
      "Profile and highlight upkeep",
    ],
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    short: "Posts, carousels, and drops built to perform.",
    description:
      "Copy, design, and format mix crafted for scroll-first audiences—whether you sell experiences, products, or services.",
    deliverables: [
      "Feed and carousel design",
      "Caption development",
      "Story sequences",
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    short: "Products, people, and places—lit like they matter.",
    description:
      "On-location shoots for products, interiors, team moments, and menu heroes when food is part of your story.",
    deliverables: [
      "Shot lists per visit",
      "Edited selects for social",
      "Library organization",
    ],
  },
  {
    slug: "videography-reels",
    title: "Videography & Reels",
    short: "Motion that feels native to the feed.",
    description:
      "Short-form vertical video with pacing, sound, and hooks suited to Reels and short video surfaces.",
    deliverables: [
      "Reel concepts and scripts",
      "On-site capture",
      "Edit, grade, and delivery",
    ],
  },
  {
    slug: "paid-social",
    title: "Paid Social",
    short: "Boost what already works.",
    description:
      "Creative built for ads—paired with careful audience and placement thinking when you choose to run paid.",
    deliverables: [
      "Ad creative variants",
      "Campaign structure recommendations",
      "Handoff for your ad account team",
    ],
  },
  {
    slug: "community-management",
    title: "Community Management",
    short: "Replies that sound human.",
    description:
      "Inbox and comment workflows that respect brand voice and local language nuance.",
    deliverables: [
      "Response templates",
      "Escalation paths",
      "Weekly conversation summaries",
    ],
  },
  {
    slug: "hospitality-marketing",
    title: "Restaurant and Hospitality Marketing",
    short: "Restaurants, hotels, cafes, and venues.",
    description:
      "Campaign rhythms that match service hours, festivals, and menu cycles—for dining and hospitality brands, including regional food identities.",
    deliverables: [
      "Menu and offer campaigns",
      "Festival content kits",
      "Venue storytelling arcs",
    ],
  },
  {
    slug: "campaign-production",
    title: "Campaign Production",
    short: "Launches with a single visual idea.",
    description:
      "From key visual to rollout assets when you open a location, launch a product or offer, or refresh the brand.",
    deliverables: [
      "Campaign key visual",
      "Asset suite across formats",
      "Launch-week publishing plan",
    ],
  },
  {
    slug: "creative-direction",
    title: "Creative Direction",
    short: "One eye on the whole feed.",
    description:
      "Art direction on set and in post so photographers, editors, and designers move in sync.",
    deliverables: [
      "Mood boards and references",
      "On-set direction",
      "QC before publish",
    ],
  },
  {
    slug: "analytics-reporting",
    title: "Analytics & Reporting",
    short: "Learn without vanity numbers.",
    description:
      "Readable snapshots of what's working—content types, timing, and themes—without invented benchmarks.",
    deliverables: [
      "Monthly insight decks",
      "Top content review",
      "Recommendations for next cycle",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Start a project" },
] as const;

export function getClient(slug: string): PortfolioClient | undefined {
  return clients.find((c) => c.slug === slug);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}