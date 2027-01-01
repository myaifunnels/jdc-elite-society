/** Copy and data for the Coach JDC public pages (coaching only; partnerships live on the Elite Life site). */

export type AspectId = "mental" | "physical" | "financial" | "spiritual" | "emotional";

export const aspects: {
  id: AspectId;
  name: string;
  question: string;
  body: string;
  questions: [string, string];
  nextStep: string;
}[] = [
  {
    id: "mental",
    name: "Mental",
    question: "Can you think clearly when life gets heavy?",
    body: "Your focus, your decisions, and what you tell yourself when nobody is listening.",
    questions: [
      "I know what I want this year, and I can say it in one sentence.",
      "When I hit a setback, I get back to work within a few days.",
    ],
    nextStep: "Write down one goal for the next 90 days. One sentence. Read it every morning before you open your phone.",
  },
  {
    id: "physical",
    name: "Physical",
    question: "Does your body have the energy for the life you want?",
    body: "Sleep, movement, and the energy you bring home after work.",
    questions: [
      "I sleep and move enough to have energy through the day.",
      "I keep my health habits even during a busy week.",
    ],
    nextStep: "Pick one habit you can keep on your worst day, like a 15-minute walk. Do it for seven days straight.",
  },
  {
    id: "financial",
    name: "Financial",
    question: "Do you have a plan, or only a salary?",
    body: "How you earn, how you save, and the skills that help you grow your income.",
    questions: [
      "I know where my money goes each month, and I save before I spend.",
      "I am learning a skill that can grow my income.",
    ],
    nextStep: "List everything you spent in the last 30 days. Choose one amount to save first on your next payday.",
  },
  {
    id: "spiritual",
    name: "Spiritual",
    question: "What keeps you standing when results are slow?",
    body: "Your faith, your purpose, and the reason behind all the hard work.",
    questions: [
      "I know who and what I am working for.",
      "I make time each week for prayer, reflection, or gratitude.",
    ],
    nextStep: "Set ten quiet minutes this week. Write down who you are doing this for, and put it where you can see it.",
  },
  {
    id: "emotional",
    name: "Emotional",
    question: "Can you lead yourself before you lead others?",
    body: "How you handle pressure, rejection, and the people closest to you.",
    questions: [
      "I can hear no or criticism without quitting.",
      "The people closest to me feel heard by me.",
    ],
    nextStep: "Call one person you have been too busy for. Ask how they are, and only listen.",
  },
];

export const answers = [
  { value: 1, label: "Not true for me yet" },
  { value: 2, label: "Sometimes true" },
  { value: 3, label: "Mostly true" },
  { value: 4, label: "True for me now" },
] as const;

export const stories = [
  {
    name: "Roy Remulta",
    detail: "Former Catholic priest",
    src: "/elite/testimonials/roy-remulta.mp4",
    poster: "/elite/testimonials/roy-remulta.webp",
    length: "3:21",
  },
  {
    name: "Neil Villaver",
    detail: "Dentist",
    src: "/elite/testimonials/neil-villaver.mp4",
    poster: "/elite/testimonials/neil-villaver.webp",
    length: "1:25",
  },
  {
    name: "Lucky Caigoy",
    detail: "Member",
    src: "/elite/testimonials/lucky-caigoy.mp4",
    poster: "/elite/testimonials/lucky-caigoy.webp",
    length: "4:37",
  },
  {
    name: "Meiz",
    detail: "Member in Kagoshima, Japan",
    src: "/elite/testimonials/meiz.mp4",
    poster: "/elite/testimonials/meiz.webp",
    length: "1:46",
  },
  {
    name: "Daniel Malicdem",
    detail: "Member",
    src: "/elite/testimonials/daniel-malicdem.mp4",
    poster: "/elite/testimonials/daniel-malicdem.webp",
    length: "5:15",
  },
  {
    name: "Renz Acut",
    detail: "Member",
    src: "/elite/testimonials/renz-acut.mp4",
    poster: "/elite/testimonials/renz-acut.webp",
    length: "2:29",
  },
  {
    name: "Amira Estayani",
    detail: "Member",
    src: "/elite/testimonials/amira-estayani.mp4",
    poster: "/elite/testimonials/amira-estayani.webp",
    length: "1:48",
  },
];

export const contactTopics = [
  "Coaching for myself",
  "JDC Elite Society",
  "JDC Mastermind",
  "Group or 1-on-1 coaching",
  "Invite Coach JDC to speak",
  "Something else",
];
