export type Offer = {
  name: string;
  price: number;
  priceNote: string;
  /** GymDesk signup link. While null, buttons go to /contact instead. */
  signupUrl: string | null;
  heroImage: string;
  heroAlt: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  facts: string[];
  includesHeading: string;
  includes: { title: string; body: string }[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  sideImage: string;
  sideAlt: string;
  faqs: { q: string; a: string }[];
  closing: string;
};

/** Mirrors the GymDesk schedule. Update both together. */
export const weeklyClasses = [
  { day: "Monday", classes: ["Muay Thai, 6:00–7:00 pm"] },
  {
    day: "Tuesday",
    classes: ["Self-Defense, 5:30–6:30 pm", "Conditioning, 6:30–7:30 pm"],
  },
  { day: "Wednesday", classes: ["Muay Thai, 6:00–7:00 pm"] },
  {
    day: "Thursday",
    classes: ["Self-Defense, 5:30–6:30 pm", "Conditioning, 6:30–7:30 pm"],
  },
  {
    day: "Saturday",
    classes: ["Self-Defense, 9:00–10:00 am", "Muay Thai, 10:00–11:30 am"],
  },
];

const sharedFaqs = [
  {
    q: "Do I need experience?",
    a: "No. Most members start with zero experience. You will learn stance, movement and basic strikes from the beginning.",
  },
  {
    q: "Do I have to spar?",
    a: "No. Sparring is never required. Controlled sparring is only for students who are ready for it and want it.",
  },
  {
    q: "What do I bring?",
    a: "Athletic clothes and water. Bring hand wraps and gloves if you own them. We have loaner gloves when available.",
  },
  {
    q: "What if I have an injury?",
    a: "Tell the coach before class starts so your training can be adjusted. If you are unsure whether you should train, check with your doctor first.",
  },
];

export const starterPass: Offer = {
  name: "14-Day Starter Pass",
  price: 39,
  priceNote: "for 14 days of unlimited classes",
  signupUrl: "https://kaosmt.gymdesk.com/signup/v/DJ9og",
  heroImage: "/kaos-site-pic-thai-pads-1.png",
  heroAlt: "A student hitting Thai pads with a partner at KAOSMT",
  headline: "Real Muay Thai.",
  headlineAccent: "Built for Helena.",
  intro:
    "One class tells you a little. Two weeks tells you if this is for you. Come train as often as you want and find out.",
  facts: ["No experience needed", "Muay Thai, self-defense and conditioning"],
  includesHeading: "What $39 gets you",
  includes: [
    {
      title: "Every class for 14 days",
      body: "Muay Thai, KAOS Self-Defense and Strength & Conditioning. Pick one or do all three.",
    },
    {
      title: "A beginner orientation",
      body: "We show you around and cover the basics, so you know what is going on.",
    },
    {
      title: "Loaner gloves",
      body: "Borrow a pair when available. No need to buy gear to start.",
    },
    {
      title: "Your $39 counts toward membership",
      body: "Join before your pass ends and the $39 comes off your enrollment. You get a KAOSMT shirt, too.",
    },
  ],
  stepsHeading: "Your first class",
  steps: [
    {
      title: "Show up 10 minutes early",
      body: "Meet the coach, get your gloves and mention any injuries.",
    },
    {
      title: "Learn the basics",
      body: "Stance, movement and your first strikes, taught step by step.",
    },
    {
      title: "Put it to work",
      body: "Bags, pads and partner drills at your own pace.",
    },
  ],
  sideImage: "/kaos-site-pic-conditioning-2.png",
  sideAlt: "Students practicing kicks on heavy bags at KAOSMT",
  faqs: [
    ...sharedFaqs,
    {
      q: "Is there anything extra at checkout?",
      a: "Checkout adds a $0.98 processing fee, so your total is $39.98.",
    },
  ],
  closing: "Two weeks. Every class. See what you can do.",
};

export const reset: Offer = {
  name: "28-Day Reset",
  price: 99,
  priceNote: "for the full 28 days",
  signupUrl: "https://kaosmt.gymdesk.com/signup/v/lBXYj",
  heroImage: "/kaos-mt-hero-banner-2.jpg",
  heroAlt: "Heavy bags on the training floor at KAOSMT",
  headline: "28 days. A coach, a plan",
  headlineAccent: "and a new skill.",
  intro:
    "Consistency is king. Start with a small group, train on a schedule, and have a coach who notices when you miss.",
  facts: ["January 25 – February 21", "Limited to 15 people", "No experience needed"],
  includesHeading: "What $99 gets you",
  includes: [
    {
      title: "28 days of unlimited classes",
      body: "Muay Thai, KAOS Self-Defense and Strength & Conditioning. Aim for three a week.",
    },
    {
      title: "A group that starts together",
      body: "Orientation is on Monday, January 25. Everyone has the same day one.",
    },
    {
      title: "A start and finish assessment",
      body: "We do a group assessment in the first week and repeat it in the last, so you can see your own progress.",
    },
    {
      title: "A weekly check-in",
      body: "One text a week from us. How is it going, and when are you coming in next?",
    },
  ],
  stepsHeading: "How the 28 days work",
  steps: [
    {
      title: "Week 1: start",
      body: "Orientation, your first assessment and the basic strikes.",
    },
    {
      title: "Weeks 2 and 3: build",
      body: "Three classes a week. Add combinations, pad work and conditioning.",
    },
    {
      title: "Week 4: finish",
      body: "Repeat the assessment, then talk with your coach about what comes next.",
    },
  ],
  sideImage: "/kaos-site-pic-conditioning-1.png",
  sideAlt: "A coach leading a group through lunges at KAOSMT",
  faqs: [
    {
      q: "Do I need to be in shape first?",
      a: "No. You don't get in shape to start here. You start here. Exercises can be modified for your fitness level.",
    },
    ...sharedFaqs,
    {
      q: "What if I miss a class?",
      a: "Come to the next one. Classes run five days a week, so there is room to make it up.",
    },
    {
      q: "Is there anything extra at checkout?",
      a: "Checkout adds a $2.48 processing fee, so your total is $101.48.",
    },
  ],
  closing: "Day one is January 25. Be there.",
};
