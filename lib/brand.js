// ============================================================================
// brand.js : THE SINGLE SOURCE OF TRUTH
//
// Rule: if a name, number, or piece of copy appears on more than one page,
// it lives HERE, not in a page file. Change it once, it changes everywhere.
//
// Rebuilt December 2026 for the consulting model: one offer (Guided Path),
// Exit Path, a free AI Readiness Audit, two industry lanes, and franchises.
// Safe to edit by hand. No page should hardcode a price.
// ============================================================================

export const BRAND = {
  name: "Great Path Advisors",
  shortName: "Great Path",
  tagline: "AI where it helps, human where it matters.",
  priceLine: "Fortune 500 insights, small business pricing.",
  promise:
    "Hands-on AI and growth consulting for small businesses. You stay behind the wheel, and I keep you on the road.",

  // --- DOMAIN ---------------------------------------------------------------
  // ONE place to switch domains. Change `domain` and every email address and
  // canonical URL follows.
  //   1. change `domain` below
  //   2. update SITE_URL in Vercel's env vars
  //   3. reverse the redirect at the registrar
  //   4. move email LAST, and not during an active outreach campaign
  domain: "greatpathadvisors.com",
  vanityDomain: "greatpath.ai",

  emailUser: "success",
  emailDanUser: "dan",

  bookingUrl: "https://calendly.com/dan-greatpathadvisors/intro-meeting",
  // MUST match the duration set on the Calendly event itself. If you change
  // one, change the other.
  callMinutes: 30,
};

BRAND.email = `${BRAND.emailUser}@${BRAND.domain}`;
BRAND.emailDan = `${BRAND.emailDanUser}@${BRAND.domain}`;
BRAND.siteUrl = `https://www.${BRAND.domain}`;
BRAND.callLabel = `Book a ${BRAND.callMinutes} minute call`;

// --- Navigation -------------------------------------------------------------

export const NAV = [
  { label: "Guided Path", href: "/guided-path" },
  { label: "Home Services", href: "/home-services" },
  { label: "Restaurants & Retail", href: "/restaurants-retail" },
  { label: "Exit Path", href: "/paths/exit" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export const FOOTER_NAV = [
  {
    title: "Work with me",
    links: [
      { label: "Guided Path", href: "/guided-path" },
      { label: "Exit Path", href: "/paths/exit" },
      { label: "Franchises & Multi-Unit", href: "/franchises" },
      { label: "Free AI Readiness Audit", href: "/ai-readiness" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Home Services", href: "/home-services" },
      { label: "Restaurants & Retail", href: "/restaurants-retail" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Results", href: "/results" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

// --- Pricing ----------------------------------------------------------------
// Every price on the site reads from here. Change it once.

export const GUIDED = {
  monthlyLow: 400,
  monthlyHigh: 1000,
  setupLow: 500,
  setupHigh: 1000,
  annualDiscount: 0.15, // off the MONTHLY fee when paid for the year. Not on setup.
  bestFitLow: "$400K",
  bestFitHigh: "$5M",
};

export const EXIT_PRICING = {
  low: 250,
  high: 1000,
  unit: "a month",
};

export const money = (n) => "$" + n.toLocaleString("en-US");

// "$400 to $1,000 a month"
GUIDED.monthlyLabel = `${money(GUIDED.monthlyLow)} to ${money(GUIDED.monthlyHigh)} a month`;
GUIDED.setupLabel = `${money(GUIDED.setupLow)} to ${money(GUIDED.setupHigh)}`;
GUIDED.discountPct = Math.round(GUIDED.annualDiscount * 100);
// What the monthly fee works out to when you pay for the year
GUIDED.annualMonthlyLow = Math.round(GUIDED.monthlyLow * (1 - GUIDED.annualDiscount));
GUIDED.annualMonthlyHigh = Math.round(GUIDED.monthlyHigh * (1 - GUIDED.annualDiscount));
EXIT_PRICING.label = `${money(EXIT_PRICING.low)} to ${money(EXIT_PRICING.high)} ${EXIT_PRICING.unit}`;

export const PRICE_DRIVERS = [
  {
    title: "Size of the business",
    body: "Revenue and team size set the baseline. A bigger operation has more moving parts to guide.",
  },
  {
    title: "Data complexity",
    body: "One clean accounting file is simple. Several systems, paper records, or messy books take more setup and more work each month.",
  },
  {
    title: "Number of locations or lines",
    body: "More locations, crews, or product lines mean more to track and more decisions to line up.",
  },
  {
    title: "How hands-on you want me",
    body: "Some owners want a check in and a push. Others want me working the plan alongside them.",
  },
];

export const BILLING_NOTES = [
  {
    n: "01",
    title: "Quoted on a call, confirmed in writing",
    body: "We talk for 30 minutes, I learn the business, and you get one clear number. No surprises after.",
  },
  {
    n: "02",
    title: "Month to month",
    body: "No long contract. If it isn't earning its keep, you can stop at the end of any billing period.",
  },
  {
    n: "03",
    title: "Setup is one time",
    body: "Setup covers the diagnosis, your plan, your milestones, and getting your tools in place.",
  },
  {
    n: "04",
    title: "Pay for the year, save 15%",
    body: "Pay annually and take 15% off the monthly fee. Same service either way. The discount does not apply to setup.",
  },
];

// --- Home -------------------------------------------------------------------

export const HERO = {
  eyebrow: "Small business consulting · AI where it helps",
  headline: "AI that actually helps your business, and a real person to make it work.",
  sub:
    "I'm Dan. I help owners of home service, restaurant, and retail businesses find where they are leaving money on the table, then build the systems and habits to keep it.",
  trust: [
    "For businesses doing $400K to $5M",
    "Monthly guidance, not a one-off report",
    "A 30 minute intro call. No pressure.",
  ],
};

export const CREDENTIALS = [
  {
    icon: "trend",
    title: "Global leader",
    body: "Nearly two decades building reporting and decision systems at a global company.",
  },
  {
    icon: "flag",
    title: "Shop owner",
    body: "I run a physical small business, so I know the grind first hand.",
  },
  {
    icon: "bolt",
    title: "Online business owner",
    body: "I sell online too, and I use these same tools on my own numbers.",
  },
  {
    icon: "spark",
    title: "Marketing that works",
    body: "Over a million views on social media, and I can show you how.",
  },
];

export const PROBLEM = {
  eyebrow: "Sound familiar?",
  headline: "You're good at the work. Running it is where it gets messy.",
  sub:
    "Most owners I talk to know something is leaking. They just can't see where, and nobody has time to find out.",
  cards: [
    {
      icon: "gauge",
      title: "Money slips through",
      body: "Jobs priced on a guess. Calls that never get returned. Follow ups that never happen. It adds up quietly.",
    },
    {
      icon: "target",
      title: "You are the system",
      body: "Quotes, scheduling, ordering, posting. It all runs through you, so the business slows down when you do.",
    },
    {
      icon: "spark",
      title: "AI feels like noise",
      body: "Everyone says use AI. Nobody says where, or what it will actually return for a business like yours.",
    },
  ],
};

export const LANES = [
  {
    slug: "home-services",
    href: "/home-services",
    icon: "wrench",
    accent: "navy",
    tag: "Optimization",
    title: "Home Services",
    body: "HVAC, plumbing, electrical, roofing, landscaping, cleaning, and auto. Tighten quoting, scheduling, follow up, and the margin on every job.",
  },
  {
    slug: "restaurants-retail",
    href: "/restaurants-retail",
    icon: "trend",
    accent: "teal",
    tag: "Systems growth",
    title: "Restaurants & Retail",
    body: "Inventory, ordering, and labor under control, plus social media and marketing that bring people through the door.",
  },
];

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  headline: "Simple on purpose.",
  sub: "No big software rollout. We start with how your business really runs and build from there.",
  steps: [
    {
      n: "1",
      title: "We talk",
      body: `A ${BRAND.callMinutes} minute call. You tell me how the business runs and where it hurts. I tell you honestly whether I can help.`,
    },
    {
      n: "2",
      title: "We set the path",
      body: "We pick the few outcomes that matter most this year, then set milestones you can see and measure.",
    },
    {
      n: "3",
      title: "We work the plan",
      body: "Each month we check in on the milestones and use AI tools to handle the busywork. You make the calls.",
    },
    {
      n: "4",
      title: "We keep score",
      body: "We track what changed in dollars and hours, and reset the path as your business grows.",
    },
  ],
  ctaNote: `${BRAND.callMinutes} minutes, no prep, no pitch deck.`,
};

export const SPLIT = {
  eyebrow: "How I work",
  headline: BRAND.tagline,
  sub:
    "AI is great at the repetitive, the analytical, and the first draft. It is not great at knowing your business, your people, or what you can live with. That part is human.",
  cols: [
    {
      label: "The AI",
      title: "Handles the busywork",
      points: [
        "Drafts quotes, replies, and follow ups",
        "Sorts and analyzes your numbers",
        "Spots patterns you would miss",
        "Does the repetitive work every week",
      ],
    },
    {
      label: "Me",
      title: "Keeps it real",
      points: [
        "Decides what is worth fixing first",
        "Checks the AI against how your business really runs",
        "Tells you what you may not want to hear",
        "Keeps you on pace to your milestones",
      ],
    },
    {
      label: "You",
      title: "Stay behind the wheel",
      points: [
        "You make every decision",
        "You know your customers and your crew",
        "You decide what gets changed and when",
        "You keep the results",
      ],
    },
  ],
};

export const PRICING_TEASER = {
  eyebrow: "Pricing",
  headline: BRAND.priceLine,
  body: `Guided Path runs ${GUIDED.monthlyLabel}, set by the size of your business and how complex your data is. One-time setup is ${GUIDED.setupLabel}. Pay for the year and take ${GUIDED.discountPct}% off the monthly fee.`,
};

export const FOUNDER = {
  name: "Dan Merkel",
  title: "Founder, Great Path Advisors",
  quote:
    "I spent nearly two decades building the reporting and decision systems a global company runs on. Then I became a small business owner myself. The shop taught me what a spreadsheet can't: owners don't need more data. They need someone in their corner who gets it.",
  values: [
    "AI where it helps, human where it matters",
    "Fortune 500 insights, small business pricing",
    "You stay behind the wheel",
  ],
};

export const FAQ = [
  {
    q: "Who is this for?",
    a: "Owners of businesses doing roughly $400K to $5M in revenue, mostly home services, restaurants, and retail. If you own it, make the calls, and want practical help, we should talk.",
  },
  {
    q: "Do I need to know anything about AI?",
    a: "No. That is my job. I set up the tools, show you how to use them, and make sure they fit your business instead of the other way around.",
  },
  {
    q: "What does it cost?",
    a: `Guided Path runs ${GUIDED.monthlyLabel} plus a one-time setup of ${GUIDED.setupLabel}, depending on your size and how complex your data is. Pay yearly and save ${GUIDED.discountPct}% on the monthly fee.`,
  },
  {
    q: "What if my numbers are a mess?",
    a: "That is normal, and it is what setup is for. We work with what you have, whether it is QuickBooks, a point of sale system, spreadsheets, or a notebook.",
  },
  {
    q: "Is there a contract?",
    a: "No long-term lock in. Guided Path is month to month, or you can prepay the year for a discount.",
  },
  {
    q: "What happens on the call?",
    a: `${BRAND.callMinutes} relaxed minutes. You tell me about the business and what is not working. I ask questions, and I tell you honestly whether Guided Path is a fit. No pressure, no obligation.`,
  },
];

// --- Guided Path ------------------------------------------------------------

export const GUIDED_PATH = {
  hero: {
    eyebrow: "Guided Path",
    headline: "You stay behind the wheel. I keep you on the road.",
    sub:
      "Guided Path is ongoing consulting for owners who want AI and better systems working in their business, with a real person making sure it sticks.",
  },
  what: {
    eyebrow: "What it is",
    headline: "A plan, a pace, and someone watching the road.",
    body: [
      "We pick a destination for your business. More profit, fewer headaches, more customers, or a business that runs without you. Then we work backward to the milestones that get you there.",
      "I bring the analytics and systems experience from a global company, plus what I have learned running a shop, an online business, and a social following of my own. The AI tools I have built handle the busywork. You make the decisions.",
    ],
  },
  fit: {
    yes: [
      `Your business does roughly ${GUIDED.bestFitLow} to ${GUIDED.bestFitHigh} in revenue`,
      "You own it and make the calls",
      "You want practical moves, not theory",
      "You are willing to try things and share real numbers",
    ],
    no: [
      "You want someone to run the business for you",
      "You want AI to do everything with nobody involved",
      "You are looking for the cheapest option",
      "You are well under $400K. The free AI Readiness Audit is a better first step.",
    ],
  },
  roles: [
    {
      label: "You",
      title: "Drive",
      body: "You decide, you run the business, you keep the results.",
    },
    {
      label: "Me",
      title: "Navigate",
      body: "I build the plan, keep the milestones honest, and bring what I have seen work.",
    },
    {
      label: "AI tools",
      title: "Do the legwork",
      body: "Analysis, drafts, and repetitive tasks, set up and tuned for your business.",
    },
  ],
  timeline: [
    {
      n: "Week 1",
      title: "Diagnose",
      body: "I walk through how the business runs, find the leaks, and we pick the path.",
    },
    {
      n: "Month 1",
      title: "First wins",
      body: "We put the first fixes and tools in place and set the milestones for the year.",
    },
    {
      n: "Month 3",
      title: "Momentum",
      body: "We check progress against the milestones, keep what works, and add the next set.",
    },
    {
      n: "Month 6",
      title: "Reset",
      body: "We review what changed in dollars and hours, then set the next stretch of the path.",
    },
  ],
  included: [
    "A monthly working session with me",
    "A milestone check against your plan",
    "AI tools set up and tuned for your business",
    "Questions answered between sessions by email",
    "A short written summary of what changed and what is next",
  ],
  sample: {
    title: "Example milestone map",
    sub: "Illustrative. A plumbing company with one crew and a messy follow up process.",
    rows: [
      { when: "Days 1 to 30", what: "Every missed call gets a text back in minutes. Quotes use one template." },
      { when: "Days 31 to 60", what: "Margin is tracked by job type. The worst job type gets repriced." },
      { when: "Days 61 to 90", what: "Review requests go out automatically. The owner stops doing paperwork at night." },
    ],
  },
};

// --- Home Services ----------------------------------------------------------

export const HOME_SERVICES = {
  hero: {
    eyebrow: "Home Services · Optimization",
    headline: "Fewer missed calls. Better quotes. More profit on every job.",
    sub:
      "For HVAC, plumbing, electrical, roofing, landscaping, cleaning, and auto owners who are great at the work and tired of running the office at night.",
  },
  who: ["HVAC", "Plumbing", "Electrical", "Roofing", "Landscaping", "Cleaning", "Auto repair"],
  problems: [
    {
      icon: "target",
      title: "Missed calls and slow follow up",
      body: "A call that goes unanswered is usually a job that went to a competitor.",
      fix: "Fast text backs and follow up that run on their own.",
    },
    {
      icon: "gauge",
      title: "Quotes priced on a guess",
      body: "If you can't say what a job really costs you, you can't say what it earns.",
      fix: "Simple job costing and quote templates you trust.",
    },
    {
      icon: "trend",
      title: "No idea which jobs pay",
      body: "Some job types make the money. Some quietly lose it.",
      fix: "Margin tracked by job type, so you do more of the good ones.",
    },
    {
      icon: "wrench",
      title: "Scheduling chaos",
      body: "Crews waiting, jobs bunched up, and you playing dispatcher.",
      fix: "A scheduling rhythm that holds when you are not there.",
    },
    {
      icon: "spark",
      title: "Reviews and repeat work left to chance",
      body: "Happy customers rarely post or call back unless you ask.",
      fix: "Review requests and reminders that go out on schedule.",
    },
    {
      icon: "file",
      title: "Paperwork nights",
      body: "Invoices, estimates, and emails eat your evenings.",
      fix: "AI drafts the paperwork. You glance and send.",
    },
  ],
  plan: [
    { when: "Days 1 to 30", what: "Diagnose the leaks. Fix the phone and follow up first, since that is the fastest win." },
    { when: "Days 31 to 60", what: "Get job costing and margin by job type in place. Reprice what needs it." },
    { when: "Days 61 to 90", what: "Add reviews, repeat work reminders, and cut the paperwork. Set the next 90 days." },
  ],
  fitNote: `Best fit: owner-led businesses doing ${GUIDED.bestFitLow} to ${GUIDED.bestFitHigh} that use some kind of accounting or job software, even if it is a mess.`,
};

// --- Restaurants & Retail ---------------------------------------------------

export const RESTAURANTS_RETAIL = {
  hero: {
    eyebrow: "Restaurants & Retail · Systems growth",
    headline: "Tighter systems. Smarter inventory. More people through the door.",
    sub:
      "For restaurant, food, and retail owners who want the back of house under control and the front door busy.",
  },
  systems: [
    {
      icon: "gauge",
      title: "Inventory and ordering",
      body: "Stop over-ordering, spot waste early, and know what actually sells.",
    },
    {
      icon: "target",
      title: "Labor to demand",
      body: "Staff to the traffic you really get, not the traffic you remember.",
    },
    {
      icon: "trend",
      title: "Seasonal planning",
      body: "Plan the slow months and the rush with real numbers, not hope.",
    },
  ],
  marketing: {
    eyebrow: "Social media and marketing",
    headline: "Marketing that brings people in.",
    body: [
      "I have grown a social account to over a million views, and I learn something new every week about what works. I bring the same hands-on approach to your business.",
      "That means simple content habits, the right offers at the right time, and tracking what actually moves sales so you stop guessing.",
    ],
    points: [
      "A content rhythm you can keep up with",
      "Hooks and offers that fit your customers",
      "Tracking what brings people in the door",
      "AI tools that cut the time it takes to post",
    ],
  },
  plan: [
    { when: "Days 1 to 30", what: "Diagnose ordering, labor, and marketing. Fix the biggest leak first." },
    { when: "Days 31 to 60", what: "Put inventory and scheduling routines in place. Start a simple content rhythm." },
    { when: "Days 61 to 90", what: "Tune what is working, drop what is not, and set the next 90 days." },
  ],
  fitNote: `Best fit: owner-led restaurants, food businesses, and shops doing ${GUIDED.bestFitLow} to ${GUIDED.bestFitHigh} that want to grow without working more hours.`,
};

// --- Exit Path --------------------------------------------------------------

export const EXIT = {
  hero: {
    eyebrow: "Exit Path",
    headline: "Get ready to sell, with someone who has been through it.",
    sub:
      "Buyers pay for clean books, provable margin, and a business that runs without you. The Exit Path is a twelve month program to get all three in place before you go to market. I walk through it with you.",
  },
  forYouIf: [
    "You are thinking about selling in the next one to three years",
    "The business depends on you being there every day",
    "Your books would not survive a buyer's questions",
    "You want to know your number before someone else names it",
  ],
  covers: [
    "Owner dependency and key-person risk",
    "Normalized earnings and add-back quality",
    "Customer concentration",
    "Documented process coverage",
    "Financial record readiness",
  ],
  deliverable:
    "A twelve month roadmap with quarterly milestones, run alongside you rather than handed over.",
  pricing: `Custom, typically ${EXIT_PRICING.label} depending on the size of the business and how organized your data is. Scoped together on your call.`,
};

// --- AI Readiness Audit -----------------------------------------------------

export const AUDIT = {
  hero: {
    eyebrow: "Free · About 3 minutes",
    headline: "Where does AI actually help your business?",
    sub:
      "Five quick questions. You get a short read on where to start, and the three moves I would make first.",
  },
  questions: [
    {
      id: "speed",
      q: "When you need a basic number (sales this month, profit on a job), how fast can you get it?",
      opts: [
        { v: 3, t: "Right away" },
        { v: 2, t: "Within a few hours" },
        { v: 1, t: "A day or two" },
        { v: 0, t: "Not easily" },
      ],
    },
    {
      id: "admin",
      q: "How much of your admin work gets repeated by hand every week?",
      opts: [
        { v: 3, t: "Very little" },
        { v: 2, t: "Some" },
        { v: 1, t: "A fair amount" },
        { v: 0, t: "Most of it" },
      ],
    },
    {
      id: "decide",
      q: "How do you decide on pricing and big moves?",
      opts: [
        { v: 3, t: "Mostly from the numbers" },
        { v: 2, t: "A mix of numbers and gut" },
        { v: 0, t: "Mostly gut feel" },
      ],
    },
    {
      id: "owner",
      q: "How much does the business depend on you personally?",
      opts: [
        { v: 3, t: "It runs well without me" },
        { v: 1, t: "Somewhat dependent on me" },
        { v: 0, t: "Highly dependent on me" },
      ],
    },
    {
      id: "ai",
      q: "Have you used AI in your business?",
      opts: [
        { v: 3, t: "Yes, regularly" },
        { v: 2, t: "A little, here and there" },
        { v: 0, t: "Not yet" },
      ],
    },
  ],
  // One next step per question, shown when that answer scores low.
  steps: {
    speed: "Get one weekly number you can read in under a minute: sales, plus profit on your biggest job type or product.",
    admin: "List the three tasks you repeat most. These are the best first places to put AI to work.",
    decide: "Start tracking margin by job type or product. Pricing gets easier once you can see what each one earns.",
    owner: "Write down the five things only you do. That list is your roadmap to a business that runs without you.",
    ai: "Pick one small task, like follow up emails or quotes, and try an AI tool on it for two weeks.",
  },
  tiers: [
    {
      min: 11,
      title: "You are ready to move",
      body: "You have the basics. The gains now come from tuning what you have and aiming it at growth.",
    },
    {
      min: 6,
      title: "Some groundwork first",
      body: "There is real opportunity here. A few foundations will make AI far more useful.",
    },
    {
      min: 0,
      title: "Start simple",
      body: "That is a good place to be. A couple of small fixes will pay back fast.",
    },
  ],
  revenue: [
    "Under $400K",
    "$400K to $1M",
    "$1M to $2.5M",
    "$2.5M to $5M",
    "Over $5M",
  ],
  businessTypes: [
    "Home services or trades",
    "Restaurant or food",
    "Retail",
    "Franchise or multi-unit",
    "Something else",
  ],
};

// --- Franchises -------------------------------------------------------------

export const FRANCHISE = {
  hero: {
    eyebrow: "For franchise systems & multi-unit operators",
    headline: "One system. Many owners. One program.",
    sub:
      "Franchise owners ask for help running their units better. Guided Path gives your system a hands-on consulting program they can plug into, one unit at a time.",
  },
  problem: {
    eyebrow: "The gap",
    headline: "Every unit runs a little differently.",
    cards: [
      {
        icon: "file",
        title: "Uneven systems",
        body: "Each unit picks its own tools and habits, so the best ideas never spread.",
      },
      {
        icon: "target",
        title: "Owners who need help",
        body: "Many owners are strong operators who are stretched thin and want a guide.",
      },
      {
        icon: "gauge",
        title: "Slow to spot trouble",
        body: "By the time a weak unit shows up in the numbers, months of margin are gone.",
      },
    ],
  },
  models: {
    eyebrow: "Two ways to partner",
    headline: "Pick the model that fits your system.",
    cards: [
      {
        badge: "Model 1",
        title: "Official advisor program",
        body: "I become your system's named advisor. Your owners work with me directly under special rates and reduced setup that you negotiate for them. A real benefit for your franchisees, with almost no overhead for you.",
      },
      {
        badge: "Model 2",
        title: "Per-unit program",
        body: "You offer Guided Path to your owners as a perk or a tech add-on, priced per unit. Same hands-on guidance, rolled out across your system.",
      },
    ],
  },
  why: {
    eyebrow: "Why it works",
    headline: "The advantage grows with every unit.",
    cards: [
      {
        accent: "navy",
        title: "One playbook",
        body: "After the first units, the diagnosis and milestones are familiar, so setup gets lighter.",
      },
      {
        accent: "gold",
        title: "Shared lessons",
        body: "What works in one unit becomes a starting point for the next.",
      },
      {
        accent: "teal",
        title: "Stronger owners",
        body: "Owners who are guided well run better units and stay in your system longer.",
      },
    ],
  },
  pricing:
    "Custom per unit, built around the size of your system. Setup comes down after the first units because the playbook is reused.",
  cta: {
    headline: "Let's talk about your system.",
    sub: "Bring one or two units and we'll map what a program looks like for your owners.",
    button: "Book a franchise conversation",
  },
};

// --- About ------------------------------------------------------------------

export const ABOUT = {
  eyebrow: "About Great Path",
  headline: "Big company insight. Small business reality.",
  sub:
    "Great Path exists to put real, practical help in the hands of owners who have never had a team of analysts. And it carries the name of the five people who matter most to me.",

  story: [
    "For nearly two decades, I built the reporting and decision systems that a global company runs on. I saw how much leverage comes from simply seeing the numbers clearly and knowing the next move.",
    "Then I became a small business owner myself. I run a physical shop and an online business, and I have grown a social following from scratch. I learned fast that owners don't need more dashboards. They need someone who has done the work, who can sit across the table, and who will tell them the truth.",
  ],
  storyQuote: "I started out building automated reports. Then I realized what I like most is talking to owners.",
  storyClose:
    "So Great Path is hands-on. I use AI tools wherever they save you time and money, and I stay in the room for the parts that need a human.",

  name: {
    letters: ["G", "R", "E", "A", "T"],
    body:
      "Great Path carries my kids' name. The five of them spell out GREAT. A daily reminder of who I am building for, and the standard I hold this work to. Every owner I help is somebody's livelihood and somebody's family. I don't take that lightly.",
  },

  difference: [
    {
      title: "Corporate rigor, small business pricing",
      body: "Nearly two decades focused on hitting targets, building systems that scale, and closing gaps. You get that discipline without the overhead.",
      points: ["Hitting targets consistently", "Building systems that scale", "Finding inefficiencies and closing gaps"],
      close: "Fortune 500 insights, small business pricing.",
    },
    {
      title: "I think like an owner",
      body: "I run a shop and an online business, and I have been on the buy side of a business too. I know what it costs to make payroll and what it feels like to make a call with half the data.",
      points: ["What actually improves profit", "What reduces risk", "What makes a business easier to run, buy, or sell"],
      close: "Not theory. Not generic advice.",
    },
    {
      title: "AI where it helps, human where it matters",
      body: "AI is powerful when it is applied correctly, and a time sink when it isn't. I use it where it creates leverage, and I stay involved where judgment matters.",
      points: ["Faster analysis and fewer repeated tasks", "Better first drafts, not final decisions", "A person checking it against reality"],
      close: "AI is a tool. Not a strategy.",
    },
    {
      title: "Built around the owner",
      body: "Most advisors start with a framework and fit your business to it. I start with you: how you run, what you want, what you can live with.",
      points: [],
      close: "You stay behind the wheel.",
    },
  ],

  values: [
    {
      n: "01",
      title: "Long-term thinking",
      body: "I care where you will be in five years, not just this quarter. Durable value beats a quick spike.",
    },
    {
      n: "02",
      title: "AI where it helps, human where it matters",
      body: "The tools do the legwork. A real person makes sure it fits your business, your goals, and your life.",
    },
    {
      n: "03",
      title: "Focus on what moves the needle",
      body: "A handful of decisions drive most of the results. We spend our energy there.",
    },
    {
      n: "04",
      title: "Consistency builds value",
      body: "Small, smart moves made every month compound into something worth a great deal.",
    },
  ],

  founderNote:
    "If you own a business and you are tired of guessing, I'd like to hear about it. No pitch and no jargon, just a straight conversation about your business and where it could go.",
};

// --- Results ----------------------------------------------------------------
// Which examples appear on the Results page, in this order.
export const RESULTS_SLUGS = ["summit-air-mechanical", "lakeside-exteriors"];

export const RESULTS = {
  hero: {
    eyebrow: "Results",
    headline: "What the work looks like.",
    sub:
      "Some of these are samples, built to show the format and depth of a monthly review. One is real client work, with the name and logo changed at the owner's request. Every card says which is which.",
  },
  own: {
    eyebrow: "From my own businesses",
    headline: "I use this on my own numbers first.",
    body:
      "I run a physical shop and an online business, and I treat them as the test lab. What works there is what I bring to clients, and what doesn't gets dropped.",
    points: [
      "Grew a social account to over a million views",
      "Run a seasonal retail shop with the same planning tools I use with clients",
      "Built the analysis and reporting tools I use in every engagement",
    ],
  },
  more: "More results will appear here as clients finish their first six months.",
};

// --- Contact ----------------------------------------------------------------

export const CONTACT = {
  headline: "Let's see if this fits.",
  sub: `Tell me a little about your business and I'll point you to the right next step. If it looks like a fit, you can book a ${BRAND.callMinutes} minute call right away.`,
  emailNote: "Prefer email? Dan answers client and prospect questions directly.",
};

// --- First-visit modal ------------------------------------------------------
// Triggers on exit intent (desktop) or 60% scroll (mobile). Never on load.
// Shows once per visitor, remembered in localStorage.

export const POPUP = {
  storageKey: "gp_seen_intro_v4",
  hook: "What did your last missed call cost you?",
  body:
    "Most owners know something is leaking. Slow follow up, quotes priced on a guess, jobs that look busy but don't pay. Very few can say how much.",
  turn: "That is the first thing we find. Then we fix it, and measure it.",
  proofLead: "How I work.",
  proofQuote: BRAND.tagline,
  proofLine:
    "AI handles the busywork. I make sure it fits your business, and I say so when it doesn't.",
  cta: BRAND.callLabel,
  secondary: "See pricing",
  dismiss: "No thanks",
};

// --- Legal ------------------------------------------------------------------
// Plain-language drafts. NOT reviewed by a lawyer. Have an attorney read them
// before taking payments, and update `entity` and `governingLaw` once the
// business is formally registered.

export const LEGAL = {
  effectiveDate: "December 17, 2026",
  entity: "Great Path Advisors", // sole proprietorship; update when registered
  governingLaw: "the state in which Great Path Advisors operates",
};
