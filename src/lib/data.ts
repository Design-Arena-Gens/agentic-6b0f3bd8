export type FocusArea = "Product" | "AI" | "Engineering" | "Growth";

export interface ExperienceMilestone {
  id: string;
  role: string;
  company: string;
  start: string;
  end: string;
  location: string;
  focus: FocusArea[];
  achievements: string[];
  technologies: string[];
}

export interface ProjectHighlight {
  id: string;
  title: string;
  description: string;
  focus: FocusArea[];
  metrics: { label: string; value: string }[];
  stack: string[];
  link?: string;
}

export interface SkillCluster {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
}

export const profile = {
  name: "Avery Collins",
  title: "Product & AI Strategy Lead",
  subtitle:
    "Bridging product vision, human-centered design, and AI-first systems to ship lovable, measurable outcomes.",
  location: "San Francisco, CA",
  availability: "Open to fractional product leadership & advisory engagements",
  website: "https://agentic-6b0f3bd8.vercel.app",
  email: "hello@averycollins.io",
  phone: "+1 (415) 510-0198",
  tags: ["Product Strategy", "AI Systems", "0 → 1 Launches"],
};

export const skillClusters: SkillCluster[] = [
  {
    id: "product",
    title: "Product Leadership",
    description:
      "Translating messy problem spaces into validated hypotheses, measurable bets, and cohesive product narratives.",
    items: [
      "North-star & KPI frameworks",
      "Outcome-driven roadmaps",
      "Narrative storytelling",
      "Customer discovery",
      "Pricing & packaging",
    ],
  },
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    description:
      "Designing AI-native experiences that balance automation, oversight, and user trust across the product lifecycle.",
    items: [
      "Retrieval-augmented generation",
      "Agentic workflows",
      "Human-in-the-loop review",
      "Eval design and monitoring",
      "LLM cost optimization",
    ],
  },
  {
    id: "execution",
    title: "Execution & Delivery",
    description:
      "Driving lean, empowered teams that blend qualitative insight with pragmatic delivery pipelines.",
    items: [
      "Dual-track discovery",
      "Shape Up & bets",
      "Design systems leadership",
      "Cross-functional rituals",
      "Growth experimentation",
    ],
  },
];

export const experiences: ExperienceMilestone[] = [
  {
    id: "clarity",
    role: "Head of Product & AI",
    company: "ClarityOS",
    start: "2022",
    end: "Present",
    location: "Remote",
    focus: ["Product", "AI", "Growth"],
    achievements: [
      "Shipped an AI planning copilot that lifts weekly active teams by 64% through adaptive goal review workflows.",
      "Scaled roadmap operating rhythm across 4 squads, cutting cycle time by 28% while increasing customer NPS from 31 → 53.",
      "Formalized human-in-the-loop guardrails to ship regulated AI features with <1% escalation rate.",
    ],
    technologies: [
      "Next.js",
      "LangChain",
      "OpenAI",
      "Supabase",
      "Segment",
      "Amplitude",
    ],
  },
  {
    id: "atlas",
    role: "Principal Product Manager",
    company: "Atlas Robotics",
    start: "2019",
    end: "2022",
    location: "New York, NY",
    focus: ["Product", "Engineering"],
    achievements: [
      "Led 0 → 1 launch of fleet analytics platform adopted by 120+ enterprise warehouses.",
      "Introduced experiment review ceremonies that 3×'d learning velocity and grew activation by 19 points.",
      "Partnered with hardware engineering to create live diagnostics tooling, cutting MTTR from 47 hours to 12.",
    ],
    technologies: [
      "GraphQL",
      "Apollo",
      "Go",
      "Kubernetes",
      "gRPC",
      "Kafka",
    ],
  },
  {
    id: "wave",
    role: "Product Manager",
    company: "Wave Financial",
    start: "2016",
    end: "2019",
    location: "Toronto, Canada",
    focus: ["Product", "Growth"],
    achievements: [
      "Owned invoicing experience that processed $4.5B ARR and maintained 99.98% uptime.",
      "Launched multi-currency billing with <0.1% reconciliation errors, unlocking two new SaaS segments.",
      "Led cross-functional strike teams that reclaimed 7% revenue leakage via pricing & retention experiments.",
    ],
    technologies: ["Ruby on Rails", "React", "Snowflake", "dbt", "Mode"],
  },
];

export const projects: ProjectHighlight[] = [
  {
    id: "flowmap",
    title: "Flowmap — Strategic Planning Copilot",
    description:
      "An adaptive planning fabric that threads annual bets, team rituals, and LLM-assisted quarterly reviews into a shared operating picture.",
    focus: ["AI", "Product"],
    metrics: [
      { label: "Teams onboarded", value: "54" },
      { label: "Cycle time delta", value: "↓28%" },
      { label: "Retention", value: "81% at 6 months" },
    ],
    stack: ["Next.js", "Supabase", "OpenAI", "Temporal"],
    link: "https://clarityos.ai",
  },
  {
    id: "loopkit",
    title: "LoopKit — Experiment Decision System",
    description:
      "Modular workflow that tracks growth hypotheses, surfaces trusted classifier insights, and automates rituals for experiment debriefs.",
    focus: ["Growth", "Engineering"],
    metrics: [
      { label: "Learning velocity", value: "3.1x" },
      { label: "Activation lift", value: "+12 pts" },
      { label: "Ops savings", value: "280 hrs/qtr" },
    ],
    stack: ["Remix", "Hasura", "Python", "Dagster"],
  },
  {
    id: "fieldnotes",
    title: "Fieldnotes — Research Repository",
    description:
      "Collaborative research hub pairing AI tagging with analyst-curated narratives to amplify customer signal throughout product teams.",
    focus: ["Product", "AI"],
    metrics: [
      { label: "Research recall", value: "↑44%" },
      { label: "Insights shipped", value: "87/mo" },
      { label: "Reviewer trust", value: "4.8 / 5" },
    ],
    stack: ["Vue", "Firebase", "Cohere", "Python"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "ceo",
    name: "Priya Raman",
    title: "CEO, ClarityOS",
    quote:
      "Avery turns fuzzy ambition into grounded momentum. Their ability to choreograph AI, design, and GTM while keeping teams inspired is rare.",
  },
  {
    id: "cto",
    name: "Jamal Herrera",
    title: "CTO, Atlas Robotics",
    quote:
      "A systems thinker who still sweats the pixels. Avery translates between exec staff, control systems engineers, and customer operators without missing a beat.",
  },
  {
    id: "design",
    name: "Leah Nguyen",
    title: "Director of Design, Wave",
    quote:
      "Every initiative with Avery had a narrative spine, crisp rituals, and measurable learning loops. They make the complex feel inevitable.",
  },
];

export const highlights = [
  { label: "AI initiatives shipped", value: "17" },
  { label: "North-star bets stewarded", value: "24" },
  { label: "Team NPS (avg)", value: "58" },
  { label: "Time-to-first insight", value: "72 hrs" },
];
