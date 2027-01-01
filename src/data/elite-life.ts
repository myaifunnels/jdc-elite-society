/**
 * Elite Life International public copy. Rules from the owner: no package prices, no product or brand names
 * before they are confirmed, no investor figures, and anything not running yet is labelled as such.
 */

export const pillars = [
  {
    name: "JDC Elite Society",
    short: "Society",
    status: "Running now",
    live: true,
    body: "Our community and training home. Members build better habits, a stronger mindset, and skills they can use.",
  },
  {
    name: "E-Commerce System",
    short: "E-Commerce",
    status: "In development",
    live: false,
    body: "A marketplace where checked brands list their products and trained partners promote them.",
  },
  {
    name: "Head Office",
    short: "Head Office",
    status: "Concept stage",
    live: false,
    body: "The Elite Life Transformation Center: one place for training, fitness, events, and brand activations.",
  },
  {
    name: "Community of Business",
    short: "Business",
    status: "Open to brands",
    live: true,
    body: "Brands and business owners from different industries who share customers, skills, and opportunities.",
  },
  {
    name: "Power of Connection",
    short: "Connection",
    status: "At the heart of it",
    live: true,
    body: "The right introduction can change a business. We build the rooms where those introductions happen.",
  },
];

export const inclusions = [
  ["A sales force", "Our trained community promotes your brand during a one-year partnership."],
  ["Sales training", "We teach partners how to explain your product clearly and honestly."],
  ["Media and video", "Our media team creates video content for your brand."],
  ["Sales and marketing consultation", "We review your offer, your message, and how you sell."],
  ["Brand exposure", "Your brand is featured across our channels and campaigns."],
  ["Digital platform", "Your brand connects to our system, the Elite Portal."],
  ["Events", "You meet the community in person and online at our events."],
] as const;

export const industries = [
  "Sales Training",
  "Fitness",
  "Real Estate",
  "E-Commerce",
  "Automotive",
  "Business Solutions",
];

export const applyTopics = [
  "I have a brand to promote",
  "I want to be a strategic partner",
  "I want to promote brands",
  "I want to collaborate on an event",
  "Something else",
];

/** Each page, and the sections people look for on it. The header menus and the sticky page menus both read this. */
export const eliteNav = [
  {
    path: "/society",
    label: "JDC Elite Society",
    intro: "Our community and training home.",
    sections: [
      ["inside", "What you get inside"],
      ["paths", "Grow or promote"],
      ["members", "For current members"],
      ["questions", "Questions"],
    ],
  },
  {
    path: "/builders",
    label: "Elite Builders",
    intro: "The members who brought others in.",
    sections: [
      ["all-time", "All time"],
      ["december", "December"],
      ["november", "November"],
      ["october", "October"],
    ],
  },
  {
    path: "/partners",
    label: "For partners",
    intro: "Learn to sell and represent brands well.",
    sections: [
      ["skills", "Skills you learn"],
      ["program", "JDC Partnership Program"],
      ["recognition", "Stars and crowns"],
      ["questions", "Questions"],
    ],
  },
  {
    path: "/brands",
    label: "For brands",
    intro: "Put trained people behind your product.",
    sections: [
      ["included", "What is included"],
      ["steps", "From application to launch"],
      ["requirements", "What we ask from you"],
      ["marketplace", "The marketplace plan"],
      ["questions", "Questions"],
    ],
  },
  {
    path: "/company",
    label: "Company",
    intro: "Who we are and what we are building.",
    sections: [
      ["family", "How our names fit"],
      ["founder", "The founder"],
      ["pillars", "The five pillars"],
      ["center", "Transformation Center"],
    ],
  },
] as const;

export const pageSections = (path: (typeof eliteNav)[number]["path"]) =>
  eliteNav.find((item) => item.path === path)!.sections;

export const partnershipUrl = "https://coachjdc.org/programs/jdc-partnership";
export const joinSocietyUrl = "https://society.coachjdc.org";
export const memberSignInUrl = "https://coachjdc.org/login";
export const communityUrl = "https://community.coachjdc.org";
export const disclaimer =
  "Commissions come from verified sales only. Results depend on your own work and are never guaranteed.";
