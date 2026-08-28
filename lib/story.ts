/**
 * The narrative.
 *
 * Every line of story copy on the homepage lives here, in reading order, so the
 * arc can be edited as prose instead of hunted through JSX. Components in
 * `components/story/` and `components/sections/` are the typography and the
 * motion; this file is what they are saying.
 *
 * Ground rules, because this is a portfolio and not a pitch deck:
 *
 * - No invented metrics, clients, titles or features. Every specific number
 *   below traces to something Shaz stated or to a public product page.
 * - Where a number would be nice but nobody has given us one, the copy is
 *   written to work without it rather than reaching for a plausible figure.
 * - **No em dashes anywhere in user-facing copy.** Use a comma, a colon, a full
 *   stop, or rewrite the sentence. `npm run check` fails the build if one
 *   reaches the rendered HTML, so this is enforced rather than remembered.
 */

/** Headline lines are arrays because the break points are a design decision. */
export type Lines = string[];

export type Chapter = {
  id: string;
  /** Rendered as `CHAPTER 01`. */
  index: string;
  kicker: string;
  title: Lines;
  lede?: string;
};

/* ────────────────────────────── 00 · INTRO ────────────────────────────── */

export const INTRO = {
  eyebrow: "Shaz, Engineer & Architect",
  title: ["I build AI agents,", "automation,", "and products."],
  lede: "Enterprise systems by day. Products and experiments the rest of the time.",
  meta: { location: "Melbourne, Australia", age: "23" },
  scrollCue: "Six chapters. Start at the beginning.",
} as const;

/**
 * The contents page.
 *
 * A 24,000px story needs a map, or the visitor is scrolling on faith. This sits
 * directly under the hero and doubles as the site's argument in miniature: read
 * the six hooks in order and you already have the shape of the career before
 * you have seen a single project.
 */
export const CONTENTS = [
  {
    index: "01",
    id: "origin",
    title: "Origin",
    hook: "A thesis on reading emotion in a patient's voice. First Class Honours, 2024.",
  },
  {
    index: "02",
    id: "enterprise",
    title: "Enterprise",
    hook: "Treasury Wine Estates: data, cyber, automation, then agents with real reach.",
  },
  {
    index: "03",
    id: "products",
    title: "Products",
    hook: "Two startups. Architecture, build, billing, and the go to market plan.",
  },
  {
    index: "04",
    id: "hardware",
    title: "Hardware",
    hook: "A homelab that owes nothing to an API quota, and a robot on the bench.",
  },
  {
    index: "05",
    id: "about",
    title: "About",
    hook: "Twenty three, with a lot left to learn. That part is deliberate.",
  },
  {
    index: "06",
    id: "archive",
    title: "Archive",
    hook: "Everything else, filterable, with a case study behind every card.",
  },
] as const;

/* ───────────────────────────── 01 · ORIGIN ────────────────────────────── */

export const ORIGIN: Chapter = {
  id: "origin",
  index: "01",
  kicker: "Origin",
  title: ["I didn't start", "as an architect."],
  lede:
    "I started the way most people do, with assignments, a laptop, and no idea which of it would matter. The part that turned out to matter was not the code.",
};

/**
 * The honours result.
 *
 * Called out on its own because it is the one formal credential in the story,
 * and because the thesis it came from is the hinge the whole chapter turns on.
 */
export const HONOURS = {
  award: "First Class Honours",
  year: "2024",
  field: "Speech emotion detection",
  degree: "Bachelor of Computer Science",
  university: "University of Technology Sydney",
  major: "Artificial Intelligence and Data Analytics",
  span: "2021 to 2024",
  body:
    "The thesis asked whether a model could hear how a patient sounds, not only parse what they said. SVM against CNN, on the same task, judged on the same audio.",
  note: "It was the first time a model I built had to be right about a person.",
} as const;

/**
 * Stage data for the pinned Origin scene. The particle field walks these
 * formations while the labels below fade through in step. SVM and CNN are the
 * actual thesis models; the rest of the labels stay generic on purpose, since
 * the resume does not enumerate the feature set and inventing one would be
 * decoration pretending to be fact.
 */
export const ORIGIN_SCENE = {
  intro: ["It started with a", "machine learning problem."],
  question: ["Could a machine hear", "how someone felt?"],
  stages: [
    { id: "voice", label: "Voice", detail: "Recorded patient speech" },
    { id: "wave", label: "Waveform", detail: "Sound as signal" },
    { id: "features", label: "Features", detail: "The signal, made measurable" },
    { id: "models", label: "SVM vs CNN", detail: "Two models, same task, same audio" },
    { id: "answer", label: "Understanding", detail: "A prediction about a person" },
  ],
} as const;

/**
 * The timeline.
 *
 * Confirmed by Shaz: he finished university at the end of **2024** with First
 * Class Honours. That is the anchor, and everything else is positioned against
 * it.
 *
 * Deliberately four entries rather than six. The gap between 2021 and 2024 is
 * the degree, and inventing labels for 2022 and 2023 to make the rail look
 * fuller would be filling a design hole with fiction.
 *
 * TODO, two things still need his confirmation and are flagged in the footnote
 * under the rail:
 *   1. When the enterprise work actually started. It is placed at 2025 because
 *      that is the first full year after graduating, but plenty of people do
 *      that work part time during a degree.
 *   2. When StickIt and MySecureSend started. Currently folded into 2026.
 */
export const TIMELINE = [
  {
    year: "2021",
    label: "UTS begins",
    body: "Bachelor of Computer Science at the University of Technology Sydney, majoring in Artificial Intelligence and Data Analytics.",
    tags: ["UTS", "AI & Data Analytics"],
  },
  {
    year: "2022",
    label: "Working through the degree",
    body: "Junior IT consultant at a Sydney firm while studying: client support, vendor evaluations, translating business needs into systems that fit.",
    tags: ["Consulting", "Tier 1/2 support"],
  },
  {
    year: "2024",
    label: "First Class Honours",
    body: "An honours thesis on detecting emotion in patient speech, SVM against CNN on the same task. Finished at the end of the year with First Class Honours.",
    tags: ["Python", "SVM", "CNN"],
  },
  {
    year: "2025",
    label: "Treasury Wine Estates",
    body: "Technology Graduate in AI-First Software Delivery. Rotations through data engineering, cyber and architecture, then agents on AWS Bedrock AgentCore. StickIt and MySecureSend founded the same year.",
    tags: ["AWS", "Bedrock", "Startups"],
  },
  {
    year: "2026",
    label: "Architect",
    body: "Architecting the OneTWE Agent Hub, the enterprise agent platform. Promoted to Associate AI Solutions Architect, effective October 2026.",
    tags: ["AgentCore", "MCP", "OneTWE"],
  },
] as const;

export const ORIGIN_TRANSITION = {
  first: ["I started by teaching machines", "to understand people."],
  second: ["Then I stopped building assignments", "and started building systems."],
} as const;

/** The hinge between chapters 01 and 02, given a whole screen each. */
export const MODEL_TRANSITION = {
  easy: ["Getting the model to work", "was the easy part."],
  system: ["The model wasn't", "the system."],
} as const;

/* ─────────────────────────── 02 · ENTERPRISE ──────────────────────────── */

export const ENTERPRISE: Chapter = {
  id: "enterprise",
  index: "02",
  kicker: "Treasury Wine Estates",
  title: ["From prototypes", "to production."],
  lede:
    "Technology Graduate in AI-First Software Delivery at Treasury Wine Estates, January 2025. Rotations through data engineering, cyber and architecture, and then the gap between a working model and a system an organisation can depend on became the whole job.",
};

/**
 * Stage data for the pinned Enterprise scene. Each stage is a formation the
 * particle field assembles into, and each one is a rotation or a capability
 * from the resume rather than an abstract noun: dbt and Spark pipelines in the
 * data rotation, the access review in cyber, n8n automation, then agents.
 */
/**
 * Stage data for the pinned Enterprise scene.
 *
 * There were exactly three rotations: Data Engineering, Cyber, Architecture.
 * The scene still walks five formations, because the architecture rotation is
 * where automation and agentic AI actually happened, and the particles telling
 * that stretch of the story is the point. The rotation badge stays honest:
 * stages three, four and five all belong to the one architecture rotation.
 */
export const ENTERPRISE_SCENE = {
  stages: [
    {
      id: "data",
      rotation: "01",
      rotationLabel: "Data Engineering",
      label: "Data",
      detail: "dbt models and Spark ETL on Glue. Nothing downstream is better than what feeds it.",
    },
    {
      id: "cyber",
      rotation: "02",
      rotationLabel: "Cyber",
      label: "Cyber",
      detail: "IAM, access reviews, boundaries. Security stops being a checklist when a system can act.",
    },
    {
      id: "automation",
      rotation: "03",
      rotationLabel: "Architecture",
      label: "Automation",
      detail: "The architecture rotation begins with connections: n8n, Step Functions, Power Automate, systems that never spoke now talking.",
    },
    {
      id: "agents",
      rotation: "03",
      rotationLabel: "Architecture",
      label: "Agentic AI",
      detail: "Then one node in the network starts making decisions. Everything before this was a prerequisite.",
    },
    {
      id: "architecture",
      rotation: "03",
      rotationLabel: "Architecture",
      label: "The platform",
      detail: "Pull back far enough and the job changes: designing the thing every agent plugs into.",
    },
  ],
} as const;

/**
 * The FinOps conflict, verbatim from the resume in shape: a Bedrock
 * quota-provisioning defect blocked the expected route, the agent was rerouted
 * through the Anthropic API, and cold/warm latency was measured and written
 * down as a formal NFR gap instead of being waved through.
 */
export const CONFLICT = {
  kicker: "BARREL FinOps POC",
  surface: "A FinOps agent, surfaced in Teams",
  stages: [
    { id: "plan", label: "Expected path", detail: "Strands agent on Bedrock, straight to Teams" },
    { id: "block", label: "Blocked", detail: "A Bedrock quota-provisioning defect stops the route" },
    { id: "reroute", label: "Reroute", detail: "Strands pointed at the Anthropic API instead" },
    { id: "run", label: "It runs", detail: "Native Teams connectivity, no Copilot Studio" },
    { id: "measure", label: "Measured", detail: "Cold start 16.6s. Warm 11.3s. Written down as a formal NFR gap." },
  ],
  line: ["Working is not", "the same as ready."],
} as const;

/**
 * The decision moment. Resume: four platforms evaluated, three architecture
 * options drawn, one written recommendation, and the chosen base was a fork of
 * the aws-samples agent platform under MIT-0.
 */
export const DECISIONS = {
  kicker: "Choosing the platform",
  counts: { evaluated: 4, drawn: 3, chosen: 1 },
  base: "Fork of the aws-samples agent platform, MIT-0",
  lines: [
    ["The job isn't finding an", "architecture that works."],
    ["It's choosing which trade-offs", "you can live with."],
  ],
} as const;

/**
 * Ship the code: the PPM platform, diagram to product. Every item is from the
 * resume, including the fact that the build itself ran on an AI-assisted
 * coding platform hosted on AWS.
 */
export const SHIP = {
  kicker: "PPM platform",
  stages: [
    { id: "diagram", label: "HLSD", detail: "L1 and L2 diagrams, a cost model, an executive deck" },
    { id: "code", label: "Code", detail: "Next.js and TypeScript, built hands on with an AI-assisted coding platform on AWS" },
    { id: "infra", label: "Infrastructure", detail: "Elastic Beanstalk, Aurora PostgreSQL, S3, ElastiCache, Azure AD SSO" },
    { id: "live", label: "Live", detail: "195 Wrike licences retired. Auto sleep and wake cutting idle cost on non-prod" },
  ],
  line: ["I don't want to stop", "at the diagram."],
  thesis: ["Architect who", "still ships the code."],
} as const;

/**
 * The progression. Each step is a place the work actually went, and the body is
 * what changed about the problem at that step, not a skills list.
 */
export const PROGRESSION = [
  {
    id: "data",
    label: "Data",
    body: "Warehouses, pipelines, and the unglamorous truth that nothing downstream is better than what feeds it.",
  },
  {
    id: "cyber",
    label: "Cyber",
    body: "Identity, least privilege, and blast radius. Security stops being a checklist the moment a system can act on its own.",
  },
  {
    id: "automation",
    label: "Automation",
    body: "Self hosted n8n on EKS, Step Functions, Power Automate, and a written decision about which belongs where, so the answer stops depending on who is asked.",
  },
  {
    id: "agents",
    label: "Agentic AI",
    body: "Agents with real reach: an MCP server into the warehouse, a knowledge base over contracts, and a hard line between what the model decides and what SQL calculates.",
  },
  {
    id: "architecture",
    label: "Architecture",
    body: "Registries, capability routing, identity propagation. Designing the thing every one of those agents plugs into.",
  },
] as const;

/* ─────────────────── 02a · ENTERPRISE AI AGENT PLATFORM ───────────────── */

export const PLATFORM = {
  kicker: "OneTWE Agent Hub",
  year: "2026",
  title: ["A governed platform", "for agents."],
  lede:
    "The enterprise agent platform I am architecting at Treasury Wine Estates: a registry agents are published into, rather than a pile of one off bots nobody owns.",
  /**
   * The build-up. Each stage adds nodes and edges to the scene, so the visitor
   * watches the architecture assemble instead of being shown the finished
   * diagram. Node positions are percentages of the diagram box.
   *
   * Sanitised on purpose: the write servers are named per source system in the
   * real design, and here they are just "Write MCP". No internal system names,
   * no warehouse names, no endpoints.
   */
  nodes: [
    { id: "user", label: "User", detail: "A person, with permissions", x: 8, y: 50, stage: 0 },
    { id: "identity", label: "Identity", detail: "OBO / JWT propagation", x: 26, y: 78, stage: 1 },
    { id: "agent", label: "Agent", detail: "AgentCore runtime", x: 44, y: 50, stage: 2 },
    { id: "read", label: "Read MCP", detail: "One warehouse read path", x: 78, y: 24, stage: 3 },
    { id: "write", label: "Write MCP", detail: "Bespoke, per source system", x: 78, y: 76, stage: 4 },
    { id: "registry", label: "Registry", detail: "Publish, govern, discover", x: 26, y: 22, stage: 6 },
    { id: "router", label: "Capability Router", detail: "Routes over what agents can do", x: 44, y: 22, stage: 6 },
    { id: "knowledge", label: "Knowledge", detail: "Documents, per domain", x: 78, y: 50, stage: 7 },
    { id: "surfaces", label: "Surfaces", detail: "Copilot Studio, n8n, portal", x: 8, y: 22, stage: 7 },
  ],
  edges: [
    { from: "user", to: "identity", stage: 1 },
    { from: "identity", to: "agent", stage: 2 },
    { from: "agent", to: "read", stage: 3 },
    { from: "agent", to: "write", stage: 4 },
    { from: "registry", to: "router", stage: 6 },
    { from: "router", to: "agent", stage: 6 },
    { from: "agent", to: "knowledge", stage: 7 },
    { from: "surfaces", to: "router", stage: 7 },
  ],
  /** What the caption column says at each stage. */
  stages: [
    { id: "user", label: "Start simple", detail: "One person wants an answer from enterprise data." },
    { id: "identity", label: "Identity first", detail: "Their identity travels with the request. OBO and JWT, all the way down." },
    { id: "agent", label: "An agent", detail: "The runtime acts as the person who asked, never as a service account." },
    { id: "read", label: "Reads", detail: "One governed read path into the warehouse." },
    { id: "write", label: "Writes", detail: "A second route starts forming. Stop." },
    { id: "split", label: "Read ≠ Write", detail: "Writes are the blast radius. They get bespoke servers, different doors, different scrutiny." },
    { id: "govern", label: "Govern it", detail: "A registry to publish into. A router that dispatches over capabilities, not names." },
    { id: "full", label: "The platform", detail: "Knowledge bases and every surface, from Copilot Studio to n8n, reaching the same governed agents." },
  ],
  notes: [
    {
      label: "Four platforms evaluated",
      body: "Open source and AWS options assessed, three draw.io architecture options produced, one written recommendation: a fork of the aws-samples agent platform under MIT-0.",
    },
    {
      label: "Identity all the way down",
      body: "OBO / JWT propagation, so an agent acts as the person who asked and inherits their permissions, not a service account's.",
    },
    {
      label: "Capabilities, not names",
      body: "The orchestrator routes over what an agent can do. Adding one is a registration, not a routing change.",
    },
  ],
  outcome:
    "A full L1 reference architecture authored, covering connection mechanics, portal administration and the AWS infrastructure underneath it.",
} as const;

/* ──────────────────────── 02b · BUILD IT / EXPLAIN IT ─────────────────── */

export const SPEAKING = {
  lines: [["Sometimes I build it."], ["Sometimes I explain it."]],
  /**
   * Evidence, not adjectives. Every item is something Shaz actually did, and
   * there are no audience sizes, because nobody has given us one.
   */
  items: [
    {
      label: "Townhall",
      body: "Presented the n8n voice of customer pipeline as a rapid prototyping workflow capability.",
    },
    {
      label: "Hackathon",
      body: "Designed a three hour Claude hackathon that takes people from Chat to Design to Code in one sitting.",
    },
    {
      label: "Leadership",
      body: "Wrote up three architecture options for the agent platform, made the recommendation, and got the runtime decision signed off.",
    },
    {
      label: "Rollout",
      body: "Led an enterprise Claude rollout, and got Claude Code and MCP servers working on locked down corporate Windows.",
    },
  ],
} as const;

/* ───────────────────────── 02c · BY THE NUMBERS ───────────────────────── */

/**
 * The receipts.
 *
 * Every figure here is something Shaz stated or something published on one of
 * his own product sites. Nothing is estimated, rounded up, or inferred. If a
 * number is not in this list it is because nobody gave us one, and a portfolio
 * that invents a metric is worth less than one that leaves the space empty.
 */
export const NUMBERS = [
  {
    value: "195",
    unit: "licences",
    label: "Retired",
    body: "Wrike seats the organisation moved off when the PPM platform replaced it. Architect and engineer.",
  },
  {
    value: "25",
    unit: "sessions",
    label: "Claude Code",
    body: "Roughly, for StickIt's major feature sprint. The AI workflow is the delivery method, not a party trick.",
  },
  {
    value: "16.6",
    unit: "seconds",
    label: "Measured, then written down",
    body: "Cold start latency on the FinOps agent, documented as a formal NFR gap instead of waved through.",
  },
  {
    value: "0",
    unit: "files kept",
    label: "Zero retention",
    body: "MySecureSend holds a file for the seconds it takes to encrypt and send. Nothing survives the send.",
  },
] as const;

/**
 * The statement, with the receipts stapled to it. Every item is something that
 * was supposed to be blocked and happened anyway, which is the only honest way
 * to put a line this big on a page.
 */
export const IMPOSSIBLE = {
  line: ["I don't believe", "in impossible."],
  sub: "If there is a way to do it, I will find it.",
  receipts: [
    {
      label: "Blocked, then shipped",
      body: "A Bedrock quota defect killed the FinOps agent's route. It was rerouted through the Anthropic API and demoed anyway, latency measured and filed.",
    },
    {
      label: "Locked down, then running",
      body: "Claude Code and MCP servers working on locked down corporate Windows, the machine everyone said could not run them.",
    },
    {
      label: "Too big, then built",
      body: "An entire PPM platform, architected and built by one person, that retired 195 licences of commercial software.",
    },
  ],
} as const;

/* ─────────────────────── 02d · HOW I BUILD WITH AI ────────────────────── */

/**
 * The AI workflow chapter. Everything here is evidenced rather than
 * aspirational: the resume states the StickIt feature sprint ran through
 * roughly 25 Claude Code sessions with delivery tracked in Linear, the PPM
 * platform was built hands on with an AI-assisted coding platform hosted on
 * AWS, and this website's own repository carries the CLAUDE.md conventions,
 * MCP configuration and headless screenshot harness the scene depicts.
 */
export const AI_WORKFLOW = {
  kicker: "How I build",
  title: ["I built a way of", "working around AI."],
  lede:
    "Not AI as autocomplete. A delivery loop: plan, break down, implement in parallel, verify against the real thing, ship. Claude Code drives it, Linear tracks it, and the review at the end is still mine.",
  mastery:
    "This is a craft I have put real hours into: I led the enterprise Claude rollout, designed the hackathon that onboards other people, and got the toolchain running on machines it officially could not run on.",
  prompt: "build this.",
  stages: [
    { id: "prompt", label: "Prompt", detail: "A problem, stated plainly. Context comes from the repo itself." },
    { id: "plan", label: "Plan", detail: "The work broken into tasks before any code moves." },
    { id: "build", label: "Build", detail: "Parallel sessions across the codebase. Around 25 of them for StickIt's feature sprint." },
    { id: "verify", label: "Verify", detail: "Typecheck, lint, build, then screenshots of the real running product, reviewed." },
    { id: "ship", label: "Ship", detail: "Merged, deployed, tracked in Linear. The loop starts again." },
  ],
  evidence: [
    "About 25 Claude Code sessions for StickIt's major feature sprint",
    "The PPM platform, built with an AI-assisted coding platform on AWS",
    "MCP servers running on locked down corporate Windows",
    "Jarvis, the homelab NUC, running side project agents and automations on n8n and Ollama while I am at work",
    "This site: CLAUDE.md conventions, headless screenshot review, copy rules enforced at build",
  ],
} as const;

/* ──────────────────────────── 03 · PRODUCTS ───────────────────────────── */

export const PRODUCTS = {
  id: "products",
  kicker: "Products",
  title: ["At work, I could own", "the architecture."],
  titleTwo: ["I wanted to know if I", "could own everything else."],
  ownership: ["Idea", "Design", "Code", "Infrastructure", "Billing", "Analytics", "Customers", "Go to market"],
  index: "03",
  lede:
    "Two startups, founded in 2025 alongside the graduate program. Architecture, build, billing, analytics and go to market. The whole thing, not just the frontend.",
} as const;

/**
 * StickIt. Every feature and figure here appears on stickit.tax; the ATO rates
 * are the published ones the product uses.
 */
export const STICKIT = {
  index: "01 / Product",
  name: "StickIt",
  href: "https://stickit.tax",
  hook: ["Taxes suck."],
  hookTwo: ["So I built something", "to make them suck less."],
  lede:
    "An AI tax deduction tracker for young Australians, sole traders and gig workers. Snap a receipt, let it sort itself against ATO rules, hand your accountant a report at the end of the year.",
  /**
   * The four beats of the product.
   *
   * `chip` is what the sticky pane surfaces beside the phone for that beat.
   * There is exactly one real app screenshot available, so the pane holds it
   * throughout and the chip does the changing, rather than cutting four fake
   * screens out of the marketing site and calling them app UI.
   */
  beats: [
    {
      id: "snap",
      label: "Snap",
      title: "Photograph the receipt.",
      body: "The AI reads merchant, amount, date and GST. You never type a number in manually.",
      chip: "2 to 5s read",
    },
    {
      id: "sort",
      label: "Sort",
      title: "Sorted against ATO rules.",
      body: "Every deduction carries a confidence score: high, medium or low. Honest, rather than confident.",
      chip: "High / Med / Low",
    },
    {
      id: "ask",
      label: "Ask",
      title: "Ask StickIt.",
      body: "Plain English answers to deduction questions, with the ATO rule cited rather than paraphrased.",
      chip: "ATO rule cited",
    },
    {
      id: "report",
      label: "Report",
      title: "An EOFY report, in one tap.",
      body: "A PDF an accountant will accept, or something you can lodge yourself in myTax.",
      chip: "One tap, one PDF",
    },
  ],
  facts: [
    { label: "WFH", value: "70¢", detail: "per hour, fixed rate method. Both ATO methods calculated and compared." },
    { label: "Vehicle", value: "91¢", detail: "per kilometre, tracked toward the 5,000km annual cap." },
    { label: "Confidence", value: "H / M / L", detail: "a score on every deduction, never hidden." },
  ],
  stack: [
    "React Native / Expo",
    "Supabase",
    "Claude API",
    "RevenueCat",
    "Face ID",
    "Magic link PKCE",
    "PostHog + Sentry",
  ],
  /** The receipt journey that opens the scene. */
  receipt: [
    { id: "receipt", label: "A receipt", detail: "Photographed, not typed" },
    { id: "scan", label: "Read", detail: "Merchant, amount, date, GST" },
    { id: "sort", label: "Sorted", detail: "Against ATO deduction rules" },
    { id: "phone", label: "Tracked", detail: "With a confidence score attached" },
  ],
  status: "TestFlight ready. Built through roughly 25 Claude Code sessions, delivery tracked in Linear. Marketing site live at stickit.tax.",
} as const;

/**
 * MySecureSend. Everything below is stated publicly on mysecuresend.com.au.
 * Deliberately no compliance guarantee is claimed: the product is *positioned*
 * around obligations, and that is how it is described here.
 */
export const MYSECURESEND = {
  index: "02 / Product",
  name: "MySecureSend",
  href: "https://mysecuresend.com.au",
  hook: ["Some files shouldn't", "travel like normal files."],
  lede:
    "Encrypted file delivery for Australian medical, legal, finance and real estate practices. Built to fit the inbox people already have open, because portals get ignored.",
  /** The data journey, drawn as SVG rather than stock cybersecurity imagery. */
  journey: [
    { id: "file", label: "File", detail: "PDF, Office, anything, up to 25 MB" },
    { id: "encrypt", label: "AES-256", detail: "Encrypted on Sydney servers before it leaves" },
    { id: "send", label: "Your own domain", detail: "Sent from your Gmail or Outlook 365, into your sent folder" },
    { id: "key", label: "Separate channel", detail: "Password by SMS, email or date of birth" },
    { id: "recipient", label: "Recipient", detail: "Two channels, two layers" },
  ],
  pillars: [
    {
      label: "Zero file retention",
      body: "Files exist on the system for the seconds it takes to encrypt and send. Nothing is kept afterwards.",
    },
    {
      label: "Australian data residency",
      body: "Database, hosting and the encryption service all run in Sydney.",
    },
    {
      label: "Send only access",
      body: "The Gmail and Outlook scopes are send only. No inbox read access, ever.",
    },
    {
      label: "PII subject redaction",
      body: "The subject line becomes a reference number, keeping names and dates of birth out of mail server logs.",
    },
    {
      label: "Tamper evident audit log",
      body: "Recipient, timestamp, file names and delivery status. The compliance paper trail, built in.",
    },
    {
      label: "Outlook add-in",
      body: "Attach, click Send Securely, done. Security inside the workflow instead of beside it.",
    },
  ],
  outcome:
    "Live, with an Outlook add-in and a 100 client go to market plan across outbound, an MSP channel and a founding cohort. A Claude powered voice receptionist for clinics has been prototyped as a product extension.",
} as const;

/* ──────────────────────────── 04 · HARDWARE ───────────────────────────── */

/**
 * The digital to physical pull back. Everything on the site so far has lived
 * behind glass; this is the moment the camera backs out of the screen and
 * lands on the actual desk, which exists as a real photograph.
 */
export const PHYSICAL = {
  question: ["What happens when the", "software leaves the screen?"],
  caption: "The desk where all of it happens. Monitor running code, robot parts out of frame.",
} as const;

export const HARDWARE: Chapter = {
  id: "hardware",
  index: "04",
  kicker: "Physical computing",
  title: ["Eventually I wanted", "the software to move."],
  lede:
    "A homelab that owes nothing to anyone's API quota, and a small robot being built on the bench beside it. Software you can only read is software you can only half understand.",
};

export const LAB = {
  /** Bench items. `spec` reads as a component callout rather than a bullet. */
  items: [
    {
      label: "Jarvis",
      spec: "Intel NUC · Docker",
      body: "n8n and Ollama running locally. Agents and automations that keep working when a rate limit doesn't.",
    },
    {
      label: "Robot",
      spec: "Waveshare ESP32-S3-Pico · OLED",
      body: "A mini robot build. Small display, small brain, and a lot of learning about what firmware actually costs.",
    },
    {
      label: "Parts",
      spec: "OpenSCAD · FDM",
      body: "Chassis and mounts designed as code and printed. CAD you can diff is worth the awkwardness.",
    },
  ],
  /**
   * The stated learning path, his words and his order, with what each step is
   * actually for. A list of five technologies says nothing; a list of five
   * technologies with a reason each is a plan.
   */
  path: [
    { step: "ESP32", why: "Firmware with no operating system underneath it. Learn what a microcontroller actually costs you." },
    { step: "Raspberry Pi 5 + Hailo NPU", why: "Enough compute to run inference on the robot instead of in the cloud." },
    { step: "ROS 2", why: "Stop writing bespoke plumbing and start using the vocabulary robotics already agreed on." },
    { step: "OpenCV", why: "Give it eyes before giving it opinions." },
    { step: "VLA models", why: "Vision, language and action in one loop. The reason for every step before it." },
  ],
  note: "A path, not a parts bin. Each step exists to make the next one possible.",
} as const;

/* ───────────────────────────── 05 · ABOUT ─────────────────────────────── */

export const ABOUT_STORY = {
  index: "05",
  kicker: "About",
  age: ["I'm 23."],
  /** His own words, lightly punctuated, no em dashes anywhere. */
  voice: [
    "I'm Shaz. 23, based in Melbourne, and I've always been the kind of person who needs to understand how things work.",
    "That curiosity usually turns into me trying to build something. Sometimes it's an AI system for work. Sometimes it's an app idea I've convinced myself I can ship in a weekend. Sometimes it's an ESP32, a 3D print, a random bit of hardware, or me sitting way too late at night arguing with Claude because the thing I'm building still doesn't work.",
    "I like big ideas, but I like making them real even more.",
    "I'm ambitious, probably a little too curious for my own good, and I get bored pretty quickly if I'm not learning something new. I love the feeling of starting with something I barely understand, getting obsessed with it, breaking it a few times, and eventually getting it to work.",
    "A lot of my life right now sits somewhere between AI, software, products, architecture, startups and whatever weird project has taken over my desk that week.",
    "I'm still figuring out exactly where all of it leads.",
  ],
  funLine: ["I'm 23. I think", "that's the fun part."],
  thesis: ["Architect who", "still ships the code."],
  principles: [
    {
      label: "Deterministic where it counts",
      body: "All the maths in SQL, the model interprets. A number you cannot check is not an answer.",
    },
    {
      label: "Writes are the blast radius",
      body: "Read paths and write paths get different doors, different scopes, different scrutiny.",
    },
    {
      label: "Adoption dies at the context switch",
      body: "The best security tool is the one that lives inside the thing people already have open.",
    },
    {
      label: "Ship it, then argue about it",
      body: "A working prototype settles a design debate faster than a document ever has.",
    },
  ],
} as const;

/* ──────────────────────────── 06 · WHAT'S NEXT ────────────────────────── */

/**
 * The direction.
 *
 * The brief for this site was that a visitor should reach the bottom
 * understanding where he is going, not only what he has done. These are stated
 * as intentions, in the first person, and none of them is dressed up as an
 * achievement that has already happened.
 */
export const NEXT = {
  kicker: "Where this is going",
  title: ["The next one is", "always harder."],
  items: [
    {
      label: "Agents that act",
      body: "Most agent work today is retrieval wearing a costume. The interesting version writes back, and that means governance, identity and blast radius are the actual product.",
    },
    {
      label: "Robotics, properly",
      body: "From an ESP32 on a bench to a Pi 5 with an NPU running vision language action models. Slower than software, and the failures are louder.",
    },
    {
      label: "Products that pay for themselves",
      body: "Two startups past launch. The next milestone is not another feature, it is the hundredth customer.",
    },
  ],
} as const;

/* ───────────────────────────── 07 · ENDING ────────────────────────────── */

export const ENDING = {
  marks: ["2021", "2026", "?"],
  line: ["I'm nowhere near done."],
} as const;

/** Chapter registry, drives the nav and the section markers. */
export const CHAPTERS = [
  { id: "origin", index: "01", label: "Origin" },
  { id: "enterprise", index: "02", label: "Enterprise" },
  { id: "products", index: "03", label: "Products" },
  { id: "hardware", index: "04", label: "Hardware" },
  { id: "about", index: "05", label: "About" },
] as const;
