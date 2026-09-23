/**
 * Single source of truth for all copy on the site.
 * Every factual statement here is taken from Minith Reddy's resume.
 * Do not add employers, metrics, clients or achievements that are not on the resume.
 */

export const profile = {
  name: "Minith Reddy",
  firstName: "Minith",
  role: "Social Media & Influencer Marketing Executive",
  tagline: "Influencer Partnerships • Social Media Campaigns • Brand Growth • Sales",
  statement: "Turning creators, content and campaigns into brand growth.",
  email: "minithreddy07@gmail.com",
  phone: "+91 9010405016",
  phoneHref: "tel:+919010405016",
  location: "South India",
  languages: ["English", "Hindi", "Telugu", "Tamil", "Kannada*"],
  /**
   * Social profiles are NOT listed on the resume.
   * Paste the real URLs here and they will appear in the contact section automatically.
   */
  linkedin: "",
  instagram: "",
  /** Photos supplied by Minith (graded + cropped versions live in /public/images, originals in /resources). */
  portrait: "/images/minith-red-fort.jpg",
  heroPortrait: "/images/minith-office.jpg",
};

/**
 * Reach figures supplied directly by Minith (in addition to the resume).
 * Keep these exactly as provided — do not inflate or add new metrics.
 */
export const reach = {
  headline: "A creator network that covers South India.",
  stats: [
    { value: 1000, suffix: "+", label: "Creators in a consistent, active network" },
    { value: 0, display: "Millions", label: "Of combined views across creator-led campaigns" },
    { value: 0, display: "South India", label: "Social media reach across the whole region" },
  ],
};

export type Brand = { name: string; note: string; logo?: string; logoW?: number; logoH?: number };

export const brands: Brand[] = [
  { name: "Upchar", note: "Influencer marketing" },
  { name: "CarrotKart", note: "Social, content & Shopify", logo: "/images/brands/carrotkart-mark.png", logoW: 505, logoH: 580 },
  { name: "LX7", note: "Social, content & marketing", logo: "/images/brands/lx7-mark.png", logoW: 90, logoH: 72 },
];

export const summary =
  "Marketing and sales professional with hands-on experience in influencer marketing, social media promotions, customer engagement, sales, and relationship management. Currently working with Upchar in social media influencer marketing, supporting creator-led campaigns across South India.";

export const positioning = {
  statement: "I connect brands with the right creators, audiences and opportunities.",
  body: "At Upchar I identify relevant creators, build relationships, negotiate collaborations, coordinate products and payments, and follow campaigns through to content delivery. Behind that sits a commercial mindset built in sales and customer-facing roles — focused on turning social media activity into brand awareness, audience engagement, product discovery and sales opportunities.",
  pillars: [
    "Creator relationships",
    "Campaign execution",
    "Brand visibility",
    "Audience engagement",
    "Product discovery",
    "Sales opportunities",
  ],
};

export type Role = {
  id: string;
  company: string;
  title: string;
  period: string;
  chapter: string;
  points: string[];
};

export const primaryRoles: Role[] = [
  {
    id: "upchar",
    company: "Upchar",
    title: "Social Media & Influencer Marketing Executive",
    period: "May 2026 — Present",
    chapter: "Influencer Marketing",
    points: [
      "Building a creator network across South India, helping the brand reach new and relevant audiences.",
      "Researching influencers on audience fit, content category, engagement, reach and brand relevance.",
      "Turning creator outreach into commercial collaborations — requirements, pricing, deliverables, closing.",
      "Running the campaign journey: selection, deal confirmation, product dispatch, payment coordination, posting schedules, follow-up.",
      "Keeping creator relationships strong for repeat collaborations and a dependable influencer pipeline.",
      "Coordinating content requirements and posting timelines so promotions land as planned.",
      "Supporting campaigns built for brand visibility, social engagement, product discovery and sales opportunities.",
    ],
  },
  {
    id: "carrotkart",
    company: "CarrotKart / LX7",
    title: "Social Media, Content & Marketing — Freelance",
    period: "July 2025 — Present",
    chapter: "Social + E-commerce",
    points: [
      "Developing social media promotion ideas around products and market trends.",
      "Planning content themes and product promotions for a consistent social presence.",
      "Managing Shopify products, collections and promotional updates in step with marketing.",
      "Coordinating with design resources to turn campaign ideas into practical promotional creatives.",
    ],
  },
];

export const foundationRoles: Role[] = [
  {
    id: "adriodit",
    company: "Adriodit Synergies Pvt. Ltd.",
    title: "Tele Sales Executive",
    period: "Sep 2025 — Mar 2026",
    chapter: "Sales",
    points: [
      "Converted prospect conversations into qualified sales opportunities — needs, offerings, objections.",
      "Consistent follow-up kept prospects engaged and created more opportunities for conversion.",
      "Maintained daily sales records and accurate prospect information for organised follow-up.",
    ],
  },
  {
    id: "leadtoconnect",
    company: "LeadtoConnect",
    title: "Customer Executive",
    period: "Jan 2025 — Aug 2025",
    chapter: "Customer Experience",
    points: [
      "Resolved customer queries across phone and online channels.",
      "Kept accurate lead records and structured follow-ups for smoother coordination with internal teams.",
      "Built professional customer relationships through timely communication and issue resolution.",
    ],
  },
  {
    id: "emadi",
    company: "Emadi Silver Jewellery",
    title: "Sales Executive",
    period: "Jan 2022 — Dec 2023",
    chapter: "Sales",
    points: [
      "Guided customers through product selection and purchasing decisions, building trust.",
      "Product communication and relationship-building supported repeat customer interactions.",
      "Supported showroom operations and inventory to keep service and availability organised.",
    ],
  },
];

export const progression = [
  "Sales",
  "Customer Relationships",
  "E-commerce",
  "Social Media",
  "Influencer Marketing",
];

export type Stage = {
  key: string;
  verb: string;
  line: string;
  artifact: "feed" | "profile" | "dm" | "brief" | "collab" | "parcel" | "calendar" | "growth";
};

/** Workflow stages — descriptions paraphrase the resume's Upchar + capabilities bullets. */
export const workflow: Stage[] = [
  { key: "01", verb: "Discover", line: "Sourcing creators across Instagram, Facebook and other social platforms.", artifact: "feed" },
  { key: "02", verb: "Research", line: "Audience fit, content category, engagement, reach and brand relevance.", artifact: "profile" },
  { key: "03", verb: "Outreach", line: "First contact — and a relationship that starts there, not a transaction.", artifact: "dm" },
  { key: "04", verb: "Negotiate", line: "Pricing, deliverables, timelines, posting requirements and expectations.", artifact: "brief" },
  { key: "05", verb: "Collaborate", line: "Content requirements aligned with the campaign's objectives.", artifact: "collab" },
  { key: "06", verb: "Deliver", line: "Product dispatch and payment coordination, handled end to end.", artifact: "parcel" },
  { key: "07", verb: "Follow up", line: "Posting schedules tracked through to final content delivery.", artifact: "calendar" },
  { key: "08", verb: "Grow", line: "Repeat collaborations and a consistent network of 1,000+ creators for future campaigns.", artifact: "growth" },
];

export type Capability = {
  name: string;
  note: string;
  tone: string; // plate colour
  glyph: string;
};

export const capabilities: Capability[] = [
  { name: "Influencer Marketing", note: "Creator sourcing, outreach, relationship building", tone: "#e8542a", glyph: "◎" },
  { name: "Creator Sourcing", note: "Discovery across Instagram, Facebook and other platforms", tone: "#c7a27a", glyph: "⌕" },
  { name: "Creator Relations", note: "First contact through repeat collaborations", tone: "#8e5a6c", glyph: "∞" },
  { name: "Campaign Management", note: "Planning, coordination, timelines, deliverables", tone: "#44584a", glyph: "▦" },
  { name: "Social Media Marketing", note: "Instagram, Facebook, content and promotional campaigns", tone: "#d9895b", glyph: "♡" },
  { name: "Brand Partnerships", note: "Deal negotiation, payments, product dispatch", tone: "#5a6f86", glyph: "⇄" },
  { name: "E-commerce", note: "Products, collections and promotions", tone: "#b4b08a", glyph: "◧" },
  { name: "Shopify", note: "Store management and campaign support", tone: "#6d8a55", glyph: "⌂" },
  { name: "Sales", note: "Lead generation, follow-up, objection handling, conversion", tone: "#a23d2c", glyph: "↗" },
  { name: "Market Research", note: "Market trends, competitor and influencer research", tone: "#7b6f63", glyph: "◇" },
];

export const commerce = {
  equation: ["Content", "Social", "E-commerce"],
  result: "Product discovery",
  body: "At CarrotKart and LX7, marketing and the storefront move together. Alongside planning content themes and product promotions, Minith manages Shopify products, collections and promotional updates — so what people discover on social has somewhere coherent to land.",
  tasks: [
    { label: "Products", text: "Shopify product management" },
    { label: "Collections", text: "Collections organised around promotions" },
    { label: "Promotions", text: "Promotional updates in step with campaigns" },
    { label: "Creatives", text: "Campaign ideas turned into promotional creatives with design resources" },
  ],
};

export const socialThinking = [
  { title: "Product-first ideas", text: "Promotion concepts built around products and market trends." },
  { title: "Consistent themes", text: "Content themes that keep a brand's social presence steady." },
  { title: "Creator-led reach", text: "Creators chosen for audience fit, not just audience size." },
  { title: "Planned timelines", text: "Posting schedules coordinated so promotions land on time." },
];

export const tools = ["Instagram", "Facebook", "Shopify", "Canva", "Microsoft Excel", "ChatGPT", "Gemini AI"];

export const about = {
  lead: "Marketing and sales professional with experience across influencer marketing, social media promotions, customer engagement, sales, relationship management and e-commerce.",
  range: [
    "Creator relationships",
    "Campaign execution",
    "Commercial coordination",
    "Customer relationships",
    "E-commerce operations",
  ],
  education: {
    degree: "Bachelor of Business Administration (BBA)",
    school: "CDC University, Telangana",
    years: "2017 — 2021",
  },
};

export const story = {
  line: "From selling products to building the relationships that make products discoverable.",
  beats: [
    { year: "2022", label: "Sales", text: "Showroom sales at Emadi Silver Jewellery — guiding purchase decisions and earning customer trust." },
    { year: "2023", label: "Sales / Customer", text: "Repeat customer interactions, product communication and showroom operations." },
    { year: "2025", label: "Social + E-commerce", text: "Customer experience at LeadtoConnect, tele sales at Adriodit, and freelance social, content and Shopify for CarrotKart / LX7." },
    { year: "2026", label: "Influencer Marketing", text: "Social Media & Influencer Marketing Executive at Upchar — creator-led campaigns across South India." },
  ],
};
