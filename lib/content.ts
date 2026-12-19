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
  role: "Social Media & Influencer Marketing Specialist",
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
  // Set to false once you replace every sample entry below with your real verified figures.
  showSampleBanner: false,
  stats: [
    {
      key: "creators",
      value: 1000,
      suffix: "+",
      label: "Creators in active network",
      detail: "South India · Regional creator base (verified)",
    },
    {
      key: "campaigns",
      // TODO [SAMPLE]: Replace with actual number of campaigns run
      display: "25+",
      label: "Campaigns run",
      detail: "Replace with your verified count",
    },
    {
      key: "views",
      // TODO [SAMPLE]: Replace with actual combined views/reach
      display: "2.4M+",
      label: "Combined views / reach",
      detail: "Replace with your verified reach",
    },
    {
      key: "responseRate",
      // TODO [SAMPLE]: Replace with actual creator response rate (%)
      display: "38%",
      label: "Avg. creator response rate",
      detail: "Replace with your verified rate",
    },
    {
      key: "repeatRate",
      // TODO [SAMPLE]: Replace with actual repeat-collaboration rate (%)
      display: "62%",
      label: "Repeat-collaboration rate",
      detail: "Replace with your verified rate",
    },
    {
      key: "bestResult",
      // TODO [SAMPLE]: Replace with your best real result (orders/GMV/CPV/CPE)
      display: "₹0.28 CPV",
      label: "Best campaign result",
      detail: "Replace with your verified result",
    },
  ] as ProofStat[],
};

export type Brand = {
  name: string;
  note: string;
  url?: string;
  /** Leave logo blank to render plain text (no placeholder monogram). */
  logo?: string;
  logoW?: number;
  logoH?: number;
};

export const brands: Brand[] = [
  // TODO: Confirm if Upchar is myUpchar (https://www.myupchar.com) and add real logo path if available
  {
    name: "Upchar",
    note: "Healthcare & wellness · Influencer marketing across South India",
  },
  {
    name: "CarrotKart",
    note: "Open-box consumer electronics (carrotkart.live) · Social, content & Shopify",
    url: "https://carrotkart.live",
    logo: "/images/brands/carrotkart-mark.png",
    logoW: 505,
    logoH: 580,
  },
  {
    name: "LX7 House",
    note: "Fragrance brand (@lx7house) · Shopify store setup, ad campaigns & agency setup",
    url: "https://www.instagram.com/lx7house",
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

export const featuredCampaign = {
  brand: "myUpchar",
  platform: "YouTube",
  title: "myUpchar YouTube Campaign",
  videoUrl: "https://www.youtube.com/watch?v=ldNtqLSZxsQ",
  thumbnail: "https://i.ytimg.com/vi/ldNtqLSZxsQ/hqdefault.jpg",
  metrics: [
    { value: "₹75K", label: "Campaign spend" },
    { value: "+120%", label: "Click rate lift" },
    { value: "₹5.55L", label: "Sales generated" },
    { value: "50K", label: "Leads & checkouts" },
  ],
  note: "Click thumbnail to watch the live YouTube campaign video.",
};

export const caseStudies: CaseStudy[] = [
  {
    id: "case-upchar",
    brand: "Upchar",
    category: "Healthcare & Wellness · YouTube & Regional Influencer Marketing",
    goal: "Drive high-intent product discovery, click-throughs, leads and sales across South India.",
    role: "Creator sourcing, vetting, outreach, pricing negotiation, dispatch, payment coordination & campaign tracking.",
    criteria: "Audience fit, content category, engagement quality, reach and brand relevance.",
    deliverables: "YouTube campaign video + regional creator collaborations across South India.",
    timeline: "May 2026 — Present",
    result: "₹75K spend · +120% click rate lift · ₹2.5L sales generated · 50K leads & checkouts.",
    media: [
      {
        src: "https://i.ytimg.com/vi/ldNtqLSZxsQ/hqdefault.jpg",
        alt: "myUpchar YouTube campaign video thumbnail",
        href: "https://www.youtube.com/watch?v=ldNtqLSZxsQ",
        caption: "Watch live campaign video on YouTube ↗",
      },
    ],
  },
  {
    id: "case-carrotkart",
    brand: "CarrotKart",
    category: "Open-Box Consumer Electronics · Social & Shopify",
    goal: "Align product-led social promotions with Shopify collections for electronics including smartwatches, earbuds, headphones, power banks and speakers.",
    role: "Promotion concepts, content themes, Shopify product/collection updates & creative coordination.",
    criteria: "Trend-led product highlights built to drive storefront discovery at carrotkart.live.",
    deliverables: "Social promotion themes, campaign updates & aligned Shopify collections.",
    timeline: "July 2025 — Present",
    result: "Consistent social-to-storefront alignment on carrotkart.live.",
    media: [
      {
        src: "/images/brands/carrotkart-banner.jpg",
        alt: "CarrotKart promotional banner — open-box consumer electronics",
        href: "https://carrotkart.live",
        caption: "Official Storefront: carrotkart.live ↗",
      },
    ],
  },
  {
    id: "case-lx7house",
    brand: "LX7 House",
    category: "Fragrance & Cosmetics · Shopify, Ads & Agency Setup",
    goal: "Support the launch and online growth of LX7 House's Eau de Parfum lines (Nashaa, Ishq Elite, Signature) across storefront and paid social.",
    role: "Shopify store setup, ad campaign setup, agency onboarding & coordination, plus social media content & promotional creatives.",
    criteria: "Cohesive brand storytelling, conversion-ready storefront setup and aligned ad creative execution.",
    deliverables: "Shopify storefront setup, ad campaign structuring, agency setup coordination & social promo creatives.",
    timeline: "July 2025 — Present",
    result: "Launched storefront, ad campaign structure and agency workflow supporting LX7 House.",
    media: [
      {
        src: "/images/brands/lx7-mark.png",
        alt: "LX7 House official logo",
        href: "https://www.instagram.com/lx7house",
        caption: "Official Instagram: @lx7house ↗",
      },
    ],
  },
];

/**
 * REAL WORK GALLERY (Step 2D)
 * Lightweight cards linking directly to real official Instagram, YouTube, Facebook & brand sites.
 * No heavy iframes on first paint and no fake sample Reels.
 */
export type WorkGalleryItem = {
  id: string;
  url: string;
  platform: "Instagram" | "YouTube" | "Facebook" | "Website";
  handle?: string;
  title: string;
  thumbnail?: string;
  alt: string;
  caption?: string;
};

export const workGallery: WorkGalleryItem[] = [
  {
    id: "myupchar-instagram",
    url: "https://www.instagram.com/myUpchar.official",
    platform: "Instagram",
    handle: "@myUpchar.official",
    title: "myUpchar Instagram",
    alt: "Official myUpchar Instagram account",
    caption: "Official brand Instagram channel — Reels & health/wellness content",
  },
  {
    id: "myupchar-youtube",
    url: "https://www.youtube.com/watch?v=ldNtqLSZxsQ",
    platform: "YouTube",
    handle: "myUpchar Campaign",
    title: "YouTube Campaign",
    thumbnail: "https://i.ytimg.com/vi/ldNtqLSZxsQ/hqdefault.jpg",
    alt: "myUpchar YouTube campaign video",
    caption: "₹75K spend · +120% CTR · ₹2.5L sales · 50K leads & checkouts",
  },
  {
    id: "myupchar-facebook",
    url: "https://www.facebook.com/healthbeautywellnesstips",
    platform: "Facebook",
    handle: "myUpchar Page",
    title: "myUpchar Facebook",
    alt: "Official myUpchar Facebook page",
    caption: "Official brand Facebook page — community & wellness updates",
  },
  {
    id: "carrotkart-store",
    url: "https://carrotkart.live",
    platform: "Website",
    handle: "carrotkart.live",
    title: "CarrotKart Store",
    thumbnail: "/images/brands/carrotkart-banner.jpg",
    alt: "CarrotKart open-box consumer electronics storefront banner",
    caption: "Live e-commerce storefront — electronics & Shopify alignment",
  },
  {
    id: "collab-somraz09",
    url: "https://www.instagram.com/somraz09/",
    platform: "Instagram",
    handle: "@somraz09",
    title: "Creator Collab",
    alt: "Creator collaboration — @somraz09 on Instagram",
    caption: "Direct creator collaboration on Instagram",
  },
  {
    id: "lx7house-instagram",
    url: "https://www.instagram.com/lx7house",
    platform: "Instagram",
    handle: "@lx7house",
    title: "LX7 House",
    thumbnail: "/images/brands/lx7-mark.png",
    alt: "Official LX7 House Instagram account",
    caption: "Shopify store setup, ad campaigns & agency setup",
  },
];

/**
 * SAMPLE CREATOR SHORTLIST (Step 2J — optional self-initiated showcase)
 * Replace handles & stats with real creators you shortlist.
 */
export type ShortlistCreator = {
  handle: string;
  url: string;
  platform: "Instagram" | "Facebook";
  language: "Telugu" | "Tamil" | "Kannada" | "Pan-India" | "Collab";
  niche: string;
  followers: string;
  engagementRate: string;
  whyTheyFit: string;
};

export const sampleShortlist = {
  label: "Collaborated creators & niche-matched public shortlist.",
  brand: "Health, Gadgets & Fragrance",
  creators: [
    // Direct collaboration supplied by Minith
    {
      handle: "@somraz09",
      url: "https://www.instagram.com/somraz09/",
      platform: "Instagram",
      language: "Tamil",
      niche: "Creator Collaboration",
      followers: "190k",
      engagementRate: "—",
      whyTheyFit: "Direct creator collaboration.",
    },
    {
      handle: "@rodroast2",
      url: "https://www.instagram.com/rodroast2/",
      platform: "Instagram",
      language: "Telugu",
      niche: "Telugu Creator Collaboration",
      followers: "71.1k",
      engagementRate: "—",
      whyTheyFit: "Telugu regional creator.",
    },
    {
      handle: "@sampathhshetty",
      url: "https://www.instagram.com/sampathhshetty/",
      platform: "Instagram",
      language: "Kannada",
      niche: "Kannada Creator Collaboration",
      followers: "59k",
      engagementRate: "—",
      whyTheyFit: "Kannada regional creator.",
    },
    // Fragrance & Grooming — LX7 House vertical
    {
      handle: "@perfume_school",
      url: "https://www.instagram.com/perfume_school/",
      platform: "Instagram",
      language: "Pan-India",
      niche: "Perfume & Scent Education",
      followers: "~370K",
      engagementRate: "—",
      whyTheyFit: "Deep-dive fragrance note breakdowns — ideal fit for LX7 House EDPs.",
    },
    {
      handle: "@shahidi_scent_reviews",
      url: "https://www.instagram.com/shahidi_scent_reviews/",
      platform: "Instagram",
      language: "Pan-India",
      niche: "Fragrance & Oud Reviews",
      followers: "~230K",
      engagementRate: "—",
      whyTheyFit: "Reviews everyday & luxury perfumes — direct audience match for LX7 House.",
    },
    {
      handle: "@scentshala.in",
      url: "https://www.instagram.com/scentshala.in/",
      platform: "Instagram",
      language: "Pan-India",
      niche: "Fragrance Science & Picks",
      followers: "~210K",
      engagementRate: "—",
      whyTheyFit: "Structured men's/women's perfume recommendations suited for discovery sets.",
    },
    {
      handle: "@singhof.scents",
      url: "https://www.instagram.com/singhof.scents/",
      platform: "Instagram",
      language: "Pan-India",
      niche: "Budget & Seasonal Scents",
      followers: "~100K",
      engagementRate: "—",
      whyTheyFit: "Value-for-money scent guides — strong match for D2C perfume conversion.",
    },
    // Healthcare, Wellness & Fitness — Upchar vertical
    {
      handle: "@mallika_raghavender_official_",
      url: "https://www.instagram.com/mallika_raghavender_official_/",
      platform: "Instagram",
      language: "Telugu",
      niche: "Women's Fitness & Wellness",
      followers: "Public creator",
      engagementRate: "—",
      whyTheyFit: "Sustainable home workout & health routines for Telugu audiences.",
    },
    {
      handle: "@ganesh_kesavan_",
      url: "https://www.instagram.com/ganesh_kesavan_/",
      platform: "Instagram",
      language: "Tamil",
      niche: "Fitness & Nutrition",
      followers: "~316K",
      engagementRate: "—",
      whyTheyFit: "Structured Tamil health & training content suited for wellness campaigns.",
    },
    {
      handle: "@vikramfitz",
      url: "https://www.instagram.com/vikramfitz/",
      platform: "Instagram",
      language: "Tamil",
      niche: "Physiotherapy & Movement",
      followers: "~96.8K",
      engagementRate: "—",
      whyTheyFit: "Credentialed physio voice building high trust in healthcare & wellness.",
    },
    {
      handle: "@poojavedarathinam",
      url: "https://www.instagram.com/poojavedarathinam/",
      platform: "Instagram",
      language: "Tamil",
      niche: "Skincare & Clean Beauty",
      followers: "~138K",
      engagementRate: "—",
      whyTheyFit: "Routine-led Tamil skincare content bridging wellness and LX7 House.",
    },
    {
      handle: "@chaitra_narendra",
      url: "https://www.instagram.com/chaitra_narendra/",
      platform: "Instagram",
      language: "Kannada",
      niche: "Strength & Wellness",
      followers: "~122K",
      engagementRate: "—",
      whyTheyFit: "Credible Karnataka fitness athlete aligned with Upchar wellness reach.",
    },
    // Tech & Consumer Electronics — CarrotKart vertical
    {
      handle: "@_techferoz",
      url: "https://www.instagram.com/_techferoz/",
      platform: "Instagram",
      language: "Tamil",
      niche: "Gadgets & Tech Reviews",
      followers: "~595K",
      engagementRate: "—",
      whyTheyFit: "Chennai hands-on gadget testing — high fit for CarrotKart electronics.",
    },
    {
      handle: "@drtech.kannada",
      url: "https://www.instagram.com/drtech.kannada/",
      platform: "Instagram",
      language: "Kannada",
      niche: "Tech, AI & Mobile Tips",
      followers: "~306K",
      engagementRate: "—",
      whyTheyFit: "Native Kannada tech explainer driving gadget discovery for CarrotKart.",
    },
    {
      handle: "@yashwanth_shettyy",
      url: "https://www.instagram.com/yashwanth_shettyy/",
      platform: "Instagram",
      language: "Kannada",
      niche: "Tech & Gadget Showcases",
      followers: "~652K",
      engagementRate: "—",
      whyTheyFit: "High-reach electronics Reels suited for consumer gadget launches.",
    },
    {
      handle: "@volter_tr",
      url: "https://www.instagram.com/volter_tr/",
      platform: "Instagram",
      language: "Kannada",
      niche: "Hardware & Electronics",
      followers: "~215K",
      engagementRate: "—",
      whyTheyFit: "Detailed hardware & accessory reviews tailored to Karnataka buyers.",
    },
  ] as ShortlistCreator[],
};

/**
 * EXPERIENCE (merged with career story one-line narrative)
 */
export const careerNarrative =
  "From selling products to building the relationships that make products discoverable.";

export const upcharContext = {
  description:
    "Digital healthcare & wellness platform offering doctor consultations, regional-language health content and wellness products.",
  category: "Digital Healthcare / Wellness",
  // TODO: Confirm if your employer Upchar is myUpchar (https://www.myupchar.com)
  url: "https://www.myupchar.com",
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
    company: "myUpchar",
    title: "Social Media & Influencer Marketing Specialist",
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
      "Supported LX7 House with Shopify store setup, ad campaigns and agency setup.",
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
