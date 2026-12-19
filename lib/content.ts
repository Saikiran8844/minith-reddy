/**
 * Single source of truth for all copy and structured data on the site.
 * RULE: Do not invent metrics, brands, testimonials, links, handles or client names.
 * Blank fields marked with TODO stay hidden on the live page until supplied.
 */

export const SITE_URL = "https://minith-reddy.vercel.app";

export type LanguageItem = {
  name: string;
  /** TODO: Optional proficiency label (e.g. Native, Fluent, Conversational, Working proficiency) */
  proficiency?: string;
};

export const profile = {
  name: "Minith Reddy",
  firstName: "Minith",
  role: "Social Media & Influencer Marketing Executive",
  heroHeadline:
    "Regional creator marketing across South India.",
  tagline: "Influencer Partnerships • Social Media Campaigns • Brand Growth • Sales",
  statement: "Creator-led campaigns that move products, built across South India.",
  badgeText: "1,000+ Creators · South India · ",
  email: "minithreddy07@gmail.com",
  phone: "+91 9010405016",
  phoneHref: "tel:+919010405016",
  location: "New Delhi",
  resumePath: "/Minith_Reddy_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/minith-reddy-tokala/",
  // TODO: Add Instagram profile URL (hidden on live page until filled)
  instagram: "",
  portrait: "/images/minith-red-fort.jpg",
  heroPortrait: "/images/minith-office.jpg",
  languages: [
    { name: "English" }, // TODO: Add proficiency label
    { name: "Hindi" }, // TODO: Add proficiency label
    { name: "Telugu" }, // TODO: Add proficiency label
    { name: "Tamil" }, // TODO: Add proficiency label
    { name: "Kannada" }, // TODO: Add proficiency label (asterisk removed per copy fix)
  ] as LanguageItem[],
};

/**
 * Three-language Welcome greeting kept from the original brand intro.
 */
export const greetings = [
  { text: "Welcome", lang: "en" },
  { text: "స్వాగతం", lang: "te" },
  { text: "स्वागत है", lang: "hi" },
];

/**
 * PROOF / IN NUMBERS
 * Only stats with a non-empty `value` or `display` are shown on the live page.
 * Leave unverified numbers blank until supplied.
 */
export type ProofStat = {
  key: string;
  label: string;
  /** Numeric value for animated counter (optional). */
  value?: number;
  suffix?: string;
  /** Text value for non-counter stats (e.g. "18%", "₹12L GMV"). */
  display?: string;
  detail?: string;
};

export const proof = {
  headline: "Network Stats.",
  stats: [
    {
      key: "creators",
      value: 1000,
      suffix: "+",
      label: "Creators in active network",
      detail: "South India · Regional creator base",
    },
    {
      key: "campaigns",
      // TODO: Supply number of campaigns run
      display: "",
      label: "Campaigns run",
    },
    {
      key: "views",
      // TODO: Supply verified combined views/reach (replaces vague "Millions")
      display: "",
      label: "Combined views / reach",
    },
    {
      key: "responseRate",
      // TODO: Supply average creator response rate (%)
      display: "",
      label: "Avg. creator response rate",
    },
    {
      key: "repeatRate",
      // TODO: Supply repeat-collaboration rate (%)
      display: "",
      label: "Repeat-collaboration rate",
    },
    {
      key: "bestResult",
      // TODO: Supply best verifiable result (orders/GMV influenced, CPV, CPE)
      display: "",
      label: "Best campaign result",
    },
  ] as ProofStat[],
};

export type Brand = {
  name: string;
  note: string;
  /** Leave logo blank to render plain text (no placeholder monogram). */
  logo?: string;
  logoW?: number;
  logoH?: number;
};

export const brands: Brand[] = [
  // TODO: Add real Upchar logo path in /public/images/brands/ when available
  { name: "Upchar", note: "Social Media & Influencer Marketing" },
  {
    name: "CarrotKart",
    note: "Social, content & Shopify",
    logo: "/images/brands/carrotkart-mark.png",
    logoW: 505,
    logoH: 580,
  },
  {
    name: "LX7",
    note: "Social, content & marketing",
    logo: "/images/brands/lx7-mark.png",
    logoW: 90,
    logoH: 72,
  },
];

/**
 * CASE STUDIES (Step 2C)
 * Hidden on the live page while empty. Populate with real campaign data only.
 */
export type CaseStudyMedia = {
  src: string;
  alt: string;
  href?: string;
  caption?: string;
};

export type CaseStudy = {
  id: string;
  brand: string;
  category: string;
  goal: string;
  role: string;
  criteria: string;
  deliverables: string;
  timeline: string;
  result: string;
  media?: CaseStudyMedia[];
};

export const caseStudies: CaseStudy[] = [
  // TODO: Case 1 — uncomment and fill with verified data only
  // {
  //   id: "case-1",
  //   brand: "",
  //   category: "",
  //   goal: "",
  //   role: "",
  //   criteria: "",
  //   deliverables: "",
  //   timeline: "",
  //   result: "",
  //   media: [{ src: "/images/work/case-1.jpg", alt: "", href: "" }],
  // },
  // TODO: Case 2 — uncomment and fill with verified data only
  // TODO: Case 3 (optional) — uncomment and fill with verified data only
];

/**
 * REAL WORK GALLERY (Step 2D)
 * Lightweight thumbnails that link out to real Instagram/Facebook posts/reels.
 * No heavy iframes on first paint. Hidden on live page while empty.
 */
export type WorkGalleryItem = {
  id: string;
  url: string;
  platform: "Instagram" | "Facebook";
  thumbnail: string;
  alt: string;
  caption?: string;
};

export const workGallery: WorkGalleryItem[] = [
  // TODO: Add real campaign post/reel URLs and local thumbnail image paths under /public/images/work/
  // {
  //   id: "post-1",
  //   url: "https://www.instagram.com/reel/...",
  //   platform: "Instagram",
  //   thumbnail: "/images/work/post-1.jpg",
  //   alt: "Creator reel for ...",
  //   caption: "",
  // },
];

/**
 * SAMPLE CREATOR SHORTLIST (Step 2J — optional self-initiated showcase)
 * Hidden on the live page while `creators` is empty.
 */
export type ShortlistCreator = {
  handle: string;
  platform: string;
  niche: string;
  followers: string;
  engagementRate: string;
  whyTheyFit: string;
};

export const sampleShortlist = {
  label: "Sample shortlist: self-initiated project.",
  // TODO: Fill target brand/project title if supplying a self-initiated creator shortlist
  brand: "",
  creators: [] as ShortlistCreator[],
};

/**
 * EXPERIENCE (merged with career story one-line narrative)
 */
export const careerNarrative =
  "From selling products to building the relationships that make products discoverable.";

export const upcharContext = {
  // TODO: Add 1-2 line description of what Upchar is
  description: "",
  // TODO: Add Upchar category (e.g. Healthcare / Wellness / D2C)
  category: "",
  // TODO: Add Upchar website URL
  url: "",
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
    // Trimmed from 7 bullets to 3 outcome-focused lines (no invented metrics)
    points: [
      "Growing an active 1,000+ creator network across South India to expand brand reach into regional audiences.",
      "Running collaborations end to end — creator vetting, outreach, pricing negotiation, product dispatch, payment coordination and posting schedules.",
      "Building repeat collaborations and reliable campaign delivery aimed at brand visibility, engagement, product discovery and sales.",
    ],
  },
  {
    id: "carrotkart",
    company: "CarrotKart / LX7",
    title: "Social Media, Content & Marketing — Freelance",
    period: "July 2025 — Present",
    chapter: "Social & E-commerce",
    points: [
      "Developing social media promotion ideas around products and market trends.",
      "Planning content themes and product promotions for a consistent social presence.",
      "Shopify products, collections and promotional updates aligned with campaigns.",
      "Coordinating with design resources to turn campaign ideas into practical promotional creatives.",
    ],
  },
];

export const foundationRoles: Role[] = [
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
];

export const progression = [
  "Sales",
  "Customer Relationships",
  "E-commerce",
  "Social Media",
  "Influencer Marketing",
];

/**
 * 8-STEP WORKFLOW (kept concise and visual, zero "concept" mockups)
 */
export type Stage = {
  key: string;
  verb: string;
  line: string;
  artifact: "feed" | "profile" | "dm" | "brief" | "collab" | "parcel" | "calendar" | "growth";
};

export const workflow: Stage[] = [
  { key: "01", verb: "Discover", line: "Sourcing creators across Instagram, Facebook and regional social platforms.", artifact: "feed" },
  { key: "02", verb: "Research", line: "Checking audience fit, content category, engagement, reach and brand relevance.", artifact: "profile" },
  { key: "03", verb: "Outreach", line: "First contact built around a long-term relationship, not a one-off transaction.", artifact: "dm" },
  { key: "04", verb: "Negotiate", line: "Aligning pricing, deliverables, timelines, posting requirements and expectations.", artifact: "brief" },
  { key: "05", verb: "Collaborate", line: "Guiding content requirements so every post serves the campaign objective.", artifact: "collab" },
  { key: "06", verb: "Deliver", line: "Coordinating product dispatch and creator payments end to end.", artifact: "parcel" },
  { key: "07", verb: "Follow up", line: "Tracking posting schedules through to final content delivery.", artifact: "calendar" },
  { key: "08", verb: "Grow", line: "Turning collaborations into repeat partnerships and a dependable 1,000+ creator network.", artifact: "growth" },
];

/**
 * CAPABILITIES (single card grid layout, 6 focused disciplines)
 */
export type Capability = {
  name: string;
  note: string;
  tone: string;
  glyph: string;
};

export const capabilities: Capability[] = [
  { name: "Influencer Marketing", note: "Creator-led campaigns across South India built for visibility and product discovery.", tone: "#ff5a2b", glyph: "◎" },
  { name: "Creator Sourcing & Relations", note: "Discovery, outreach and relationship building from first contact to repeat collaborations.", tone: "#c7a27a", glyph: "∞" },
  { name: "Campaign Management", note: "End-to-end execution — requirements, timelines, dispatch, payments and follow-up.", tone: "#44584a", glyph: "▦" },
  { name: "Social Media Marketing", note: "Instagram and Facebook content themes, product promotions and trend-led ideas.", tone: "#d9895b", glyph: "♡" },
  { name: "Brand Partnerships", note: "Pricing negotiation, deliverable alignment and commercial coordination.", tone: "#5a6f86", glyph: "⇄" },
  { name: "E-commerce/Shopify", note: "Products, collections and promotional updates aligned with marketing campaigns.", tone: "#6d8a55", glyph: "⌂" },
];

/**
 * ADVANCED SKILLS (Step 2G)
 * Only items confirmed by Minith (`confirmed: true`) are rendered on the live page.
 * TODO: Flip `confirmed: true` for each skill Minith confirms using hands-on.
 */
export type AdvancedSkill = {
  id: string;
  title: string;
  detail: string;
  confirmed: boolean;
};

export const advancedSkills: AdvancedSkill[] = [
  {
    id: "vetting",
    title: "Creator vetting",
    detail: "Audience fit, engagement quality, fake-follower checks, audience geography.",
    confirmed: false, // TODO: Confirm hands-on experience before enabling
  },
  {
    id: "tiering",
    title: "Creator tiering",
    detail: "Nano / micro / macro creator strategy.",
    confirmed: false, // TODO: Confirm hands-on experience before enabling
  },
  {
    id: "tracking",
    title: "Tracking & measurement",
    detail: "UTMs, promo/affiliate codes, Meta Business Suite insights.",
    confirmed: false, // TODO: Confirm hands-on experience before enabling
  },
  {
    id: "amplification",
    title: "Paid amplification & usage rights",
    detail: "Whitelisting / Spark Ads and usage-rights awareness.",
    confirmed: false, // TODO: Confirm hands-on experience before enabling
  },
  {
    id: "disclosure",
    title: "Disclosure compliance",
    detail: "ASCI influencer marketing guidelines.",
    confirmed: false, // TODO: Confirm hands-on experience before enabling
  },
];

/**
 * TOOLKIT (Step 2H)
 * Confirmed tools only. Add extra tools below once confirmed by Minith.
 */
export const tools: string[] = [
  "Instagram",
  "Facebook",
  "Shopify",
  "Canva",
  "Microsoft Excel",
  "ChatGPT",
  "Gemini AI",
  // TODO: Add confirmed tools (e.g. Notion, Airtable, Google Sheets tracker, Meta Business Suite, Modash, Qoruz)
];

/**
 * ABOUT (keeps "Works across" list here only)
 */
export const about = {
  lead: "Marketing and sales professional working across influencer marketing, social media promotions, customer engagement, relationship management and e-commerce.",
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

/**
 * TESTIMONIALS (Step 2F)
 * Completely omitted from the live page while empty.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  // TODO: Add 1-3 real quotes with name, role and company
  // { quote: "", name: "", role: "", company: "" },
];

/**
 * INTRO VIDEO (Step 2K — optional, inside About)
 * Lazy-loaded with poster image; hidden on live page while `url` is empty.
 */
export const introVideo = {
  // TODO: Add 30-second intro video URL (MP4 or embed URL)
  url: "",
  // TODO: Add poster image path under /public/images/
  poster: "",
  title: "Meet Minith — 30-second intro",
};

/**
 * DOWNLOADABLE RESOURCES (Step 2I)
 * Checked against the filesystem in app/page.tsx; missing files are automatically hidden.
 */
export type ResourceItem = {
  label: string;
  description: string;
  /** Path under /public (served at /resources/...) */
  href: string;
};

export const resources: ResourceItem[] = [
  // TODO: Upload PDFs to public/resources/ to make each button appear automatically
  {
    label: "Outreach template",
    description: "PDF",
    href: "/resources/outreach-template.pdf",
  },
  {
    label: "Creator vetting checklist",
    description: "PDF",
    href: "/resources/creator-vetting-checklist.pdf",
  },
  {
    label: "Sample campaign brief",
    description: "PDF",
    href: "/resources/sample-campaign-brief.pdf",
  },
];
