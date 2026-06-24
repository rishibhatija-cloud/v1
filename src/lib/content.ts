export const siteConfig = {
  name: "NewsReach",
  tagline: "India's Premier PR Distribution Platform",
  url: "https://newsreach.in",
  description:
    "Get featured across India's top news publications to boost credibility, backlinks, and brand trust. Guaranteed media coverage for startups and established brands.",
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Network", href: "#network" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const heroContent = {
  badge: "PR Distribution Platform",
  headline:
    "Guaranteed Media Coverage That Builds Authority and Search Visibility",
  subheadline:
    "Get featured across India's top news publications to boost credibility, backlinks, and brand trust.",
  valueProposition:
    "We help startups and established brands secure authentic media coverage that delivers measurable business outcomes.",
  primaryCta: "Get Free Quote",
  secondaryCta: "View Media Network",
};

export const distributionFlowSteps = [
  { label: "Brand", description: "Your story & positioning" },
  { label: "NewsReach AI", description: "Smart targeting engine" },
  { label: "Media Network", description: "300+ publications" },
  { label: "Published Articles", description: "Editorial placements" },
  { label: "Authority Growth", description: "Trust & visibility" },
];

export const proofContent = {
  title: "Trusted PR Distribution with Proven Reach",
  description:
    "Our distribution network includes leading business, startup, lifestyle, education, and regional media platforms, ensuring your story reaches the right audience with credibility and scale.",
};

export const proofStats = [
  { value: 500, suffix: "+", label: "Brands Served" },
  { value: 30, suffix: "+", label: "Industries Covered" },
  { value: 300, suffix: "+", label: "Publications Network" },
];

export const publications = [
  "ANI",
  "Times of India",
  "Hindustan Times",
  "Business Standard",
  "Outlook",
  "Zee Digital",
  "Mint",
];

// Larger set used for the infinite logo ticker under the hero.
// `logo` points at an asset in /public/tickerlogos; omit it to fall back to the
// styled wordmark text for publications we don't have a logo for yet.
export const tickerPublications: { name: string; logo?: string }[] = [
  { name: "ANI", logo: "/tickerlogos/ani.png" },
  { name: "Times of India", logo: "/tickerlogos/times_of_india.png" },
  { name: "Hindustan Times", logo: "/tickerlogos/hindustan_times.png" },
  { name: "Economic Times", logo: "/tickerlogos/economic_times.png" },
  { name: "Outlook", logo: "/tickerlogos/outlook.png" },
  { name: "Zee News", logo: "/tickerlogos/zee_news.png" },
  { name: "Forbes India", logo: "/tickerlogos/forbes.png" },
  { name: "PTI", logo: "/tickerlogos/pti.png" },
  { name: "Business Standard" },
  { name: "Mint" },
  { name: "NDTV" },
  { name: "India Today" },
  { name: "The Hindu" },
  { name: "Business Today" },
  { name: "Firstpost" },
];

export const heroTrust = {
  rating: "Premier media network",
  note: "Trusted by 500+ brands across 30+ industries",
};

export const whyPRContent = {
  title: "Why PR Still Delivers Real Business Value",
};

export const whyPRCards = [
  {
    icon: "trophy" as const,
    title: "Brand Authority",
    description:
      "Builds trust with customers and stakeholders via credible media.",
  },
  {
    icon: "search" as const,
    title: "SEO Visibility",
    description:
      "Earn high-quality backlinks for long-term search growth.",
  },
  {
    icon: "target" as const,
    title: "Targeted Exposure",
    description:
      "Publications selected by industry relevance and audience fit.",
  },
  {
    icon: "zap" as const,
    title: "Faster Market Recognition",
    description:
      "Media coverage accelerates awareness and market positioning.",
  },
];

export const aiContent = {
  title: "Smarter PR with AI-Driven Targeting",
  intro:
    "Our AI-enabled PR process enhances distribution efficiency and acceptance rates.",
  result:
    "Better targeting, quicker publishing, and consistent outcomes.",
};

export const aiFeatures = [
  {
    icon: "map" as const,
    title: "Publication & Audience Mapping",
    description:
      "AI identifies the most relevant media outlets based on industry, geography, and intent.",
  },
  {
    icon: "pen" as const,
    title: "Content Optimization",
    description:
      "Headlines and structures are refined for better editorial approval and visibility.",
  },
  {
    icon: "chart" as const,
    title: "Automated Tracking & Reporting",
    description:
      "Faster turnarounds with transparent placement reports.",
  },
];

export const distributionStoryContent = {
  title: "How Coverage Flows From Story to Authority",
  subtitle:
    "A disciplined four-step journey from narrative to measurable media impact.",
};

export const distributionSteps = [
  {
    step: "01",
    title: "Strategy & Story Angle",
    description:
      "We define your narrative, audience intent, and editorial positioning before a single pitch goes out.",
  },
  {
    step: "02",
    title: "AI Publication Matching",
    description:
      "Our AI maps your story to the most relevant publications by industry, geography, and editorial fit.",
  },
  {
    step: "03",
    title: "Editorial Distribution",
    description:
      "Content is refined, submitted, and distributed across your matched network with editorial standards intact.",
  },
  {
    step: "04",
    title: "Coverage & Authority Report",
    description:
      "Track placements, backlinks, and visibility gains with transparent reporting tied to business outcomes.",
  },
];

export const videoContent = {
  eyebrow: "Video Spotlight",
  title: "Your Brand Story, Brought to Life",
  subtitle:
    "From press coverage to podcast features and digital media — see how NewsReach helps brands earn credible visibility across India's leading platforms.",
  videoTitle:
    "Crafting Bharat: A Startup Guide — NewsReach's flagship podcast series",
  youtubeId: "Qi75GW-UnTM",
  cta: "Get Free Quote",
};

export const videoHighlights = [
  {
    icon: "newspaper" as const,
    title: "Editorial Placements",
    description:
      "Guaranteed coverage across 300+ trusted publications.",
  },
  {
    icon: "clapperboard" as const,
    title: "Video & Podcast Production",
    description:
      "Studio shoots, editing, and distribution on top digital platforms.",
  },
  {
    icon: "trending" as const,
    title: "Measurable Reach",
    description:
      "Transparent reporting on views, placements, and brand visibility.",
  },
];

export const industries = [
  {
    icon: "rocket" as const,
    title: "Startups & Technology",
    description: "SaaS, AI, FinTech, Web3",
    accent: "#D71920",
  },
  {
    icon: "sparkles" as const,
    title: "Consumer & Lifestyle",
    description: "D2C, Fashion, Hospitality, Retail",
    accent: "#111111",
  },
  {
    icon: "building" as const,
    title: "Corporate & Enterprise",
    description: "Mfg., Logistics, Real Estate",
    accent: "#444444",
  },
  {
    icon: "graduation" as const,
    title: "Education & Healthcare",
    description: "EdTech, Clinics, Wellness",
    accent: "#D71920",
  },
  {
    icon: "globe" as const,
    title: "Government & Social Impact",
    description: "NGOs, Policy, Public Sector",
    accent: "#111111",
  },
];

export const testimonialsContent = {
  title: "Our Partners in Growth",
  subtitle:
    "Direct feedback from founders and marketing leaders who scaled their visibility with NewsReach.",
};

export const testimonials = [
  {
    quote:
      "Clear timelines, genuine publications, and strong visibility. The coverage helped us build credibility with partners and customers.",
    author: "Founder",
    role: "Startup Brand",
  },
  {
    quote:
      "Our brand gained measurable exposure across relevant platforms with quick turnaround.",
    author: "Marketing Lead",
    role: "Corporate Brand",
  },
];

export const faqs = [
  {
    question: "Can we submit articles for publishing?",
    answer:
      "Yes, all publications accept editorial or branded article submissions.",
  },
  {
    question: "Are these publications available online?",
    answer:
      "Yes, all platforms have active websites and digital editions.",
  },
  {
    question: "Can we include images in articles?",
    answer: "Yes, most allow 1–2 images per article.",
  },
  {
    question: "Can we add links in our articles?",
    answer: "Yes, contextual or follow links are generally allowed.",
  },
  {
    question: "How long does it take to publish content?",
    answer:
      "Typically 1–3 days depending on the platform and editorial review.",
  },
  {
    question: "What is the normal word limit?",
    answer:
      "Word limits usually range from 800–1,500 words depending on the publication.",
  },
  {
    question: "Are these platforms suitable for all industries?",
    answer:
      "Yes, they cover business, lifestyle, tech, education and more.",
  },
  {
    question: "Which types of content are not accepted?",
    answer:
      "Content related to gambling, adult material, alcohol, political bias, or illegal activities.",
  },
  {
    question: "Can articles be published in regional languages?",
    answer:
      "Some platforms like ETV Bharat and Jagran support regional language content.",
  },
];

export const offersContent = {
  eyebrow: "Special Offers & Discounts",
  title: "More Coverage. Better Value.",
  subtitle:
    "Stack savings across packages, bulk bookings, and limited-time windows — built to reward ambitious campaigns.",
};

export const offers = [
  {
    icon: "package" as const,
    badge: "Bundle",
    title: "Book 3+ Packages",
    description: "Combine any three or more packages and save up to 10% on the total.",
    highlight: "Up to 10% off",
  },
  {
    icon: "layers" as const,
    badge: "Bulk Booking",
    title: "Scale Your Volume",
    description: "5–10 articles get 5% off, 11–25 get 11% off, and 25+ unlock custom pricing.",
    highlight: "5% – 11% off",
  },
  {
    icon: "clock" as const,
    badge: "Limited Time",
    title: "24 / 48 / 72-Hour Windows",
    description: "Special discounted pricing available for a strict, limited-time window only.",
    highlight: "Time-boxed deal",
  },
  {
    icon: "wallet" as const,
    badge: "Advance Payment",
    title: "Pay 100% Upfront",
    description: "Settle in full in advance to unlock an additional special discount on top.",
    highlight: "Extra discount",
  },
];

export const finalCtaContent = {
  headline: "Ready to Get Featured?",
  subheadline:
    "Let's design a PR strategy aligned with your business goals. Contact us today for a customised proposal.",
  cta: "Get Free Quote",
};

export const footerLinks = {
  company: [
    { label: "About Us", href: "#" },
    { label: "Contact Us", href: "#contact" },
  ],
  services: [
    { label: "PR Distribution", href: "#" },
    { label: "Startup PR", href: "#" },
    { label: "Corporate PR", href: "#" },
    { label: "Regional PR", href: "#" },
    { label: "Wired Distribution", href: "#" },
  ],
  resources: [
    { label: "FAQs", href: "#faq" },
    { label: "Media Network", href: "#network" },
    { label: "Case Studies", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
