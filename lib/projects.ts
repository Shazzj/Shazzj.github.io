/**
 * Every project on the site, in display order.
 *
 * This file is the content. Nothing else in the repo hardcodes a project name,
 * a stack item or an outcome — edit here and the hero counter, the filter bar,
 * the grid, the detail pages, the sitemap and the JSON-LD all follow.
 */

/**
 * The filter bar renders exactly these, in this order, and nothing else.
 * A project can sit in several. Anything more specific than this — "B2B SaaS",
 * "Architecture", "Enablement" — belongs in `tags`, which are display-only.
 */
export const CATEGORIES = [
  "Startup",
  "AI Agents",
  "Automation",
  "Apps",
  "Hardware",
  "Research",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  /** URL segment: /work/<slug>. Must be unique and stable — it is the permalink. */
  slug: string;
  title: string;
  /** One line. Shown on the card and as the detail page's standfirst. */
  summary: string;
  /** Short label under the title: what this was, at a glance. */
  kind: string;
  /** Drives the filter bar. See CATEGORIES. */
  categories: Category[];
  /** Display chips. Free text — these are not filterable. */
  tags: string[];
  /** The four headliners. Exactly four should carry this. */
  featured?: boolean;
  /** External link, if there is a public one. */
  link?: { label: string; href: string };
  /** Media keys from `lib/media.ts`, if this project has imagery. */
  media?: string[];
  /** The case study. Rendered in this order on `/work/<slug>`. */
  detail: {
    /** Why it exists — the problem, before any solution. One or two sentences. */
    why: string;
    /** What I built. */
    built: string[];
    /** How it works — a flow, drawn as a numbered run. Optional. */
    how?: { label: string; detail: string }[];
    stack: string[];
    outcome: string[];
  };
};

export const PROJECTS: Project[] = [
  /* ─────────────────────────── Featured ─────────────────────────── */
  {
    slug: "stickit",
    title: "StickIt",
    kind: "Startup · Apps · AI",
    summary: "AI tax deduction tracker for young Australians.",
    categories: ["Startup", "Apps", "AI Agents"],
    tags: ["Startup", "Apps", "AI", "React Native"],
    featured: true,
    link: { label: "stickit.tax", href: "https://stickit.tax" },
    media: ["stickit/app-dashboard", "stickit/hero", "stickit/how-it-works"],
    detail: {
      why:
        "Young Australians, sole traders and gig workers leave deductions on the table every year. Not because they are careless, but because tracking a receipt in March for a return you lodge in July is a job nobody does.",
      built: [
        "A full tax-deduction tracker built to TestFlight-ready with the complete feature set, not a demo slice.",
        "AI tax-saving estimates with confidence scores attached to every deduction, so the number is never presented as more certain than it is.",
        "Receipt capture with validation, a work-from-home calculator running both ATO methods side by side at the 70c hourly rate, and a vehicle log at 91c per kilometre tracked against the 5,000km cap.",
        "“Ask StickIt”, a conversational assistant over the user's own deduction data.",
        "EOFY PDF export, so the year's work leaves the app in the shape an accountant expects.",
      ],
      how: [
        { label: "Snap", detail: "Photograph any work receipt; the AI reads merchant, amount, date and GST." },
        { label: "Sort", detail: "Categorised against ATO rules, with a confidence score attached to every one." },
        { label: "Ask", detail: "\u201cAsk StickIt\u201d answers deduction questions in plain English, citing the rule." },
        { label: "Report", detail: "One tap produces an EOFY PDF for an accountant, or for myTax." },
      ],
      stack: [
        "React Native / Expo",
        "Supabase",
        "Claude API",
        "RevenueCat, subscriptions",
        "Magic-link PKCE deep linking",
        "PostHog + Sentry",
        "Marketing site: GSAP + Lenis",
      ],
      outcome: [
        "TestFlight-ready with the full feature set.",
        "Marketing site shipped at stickit.tax.",
      ],
    },
  },
  {
    slug: "mysecuresend",
    title: "MySecureSend",
    kind: "Startup · B2B SaaS",
    summary:
      "Encrypted file delivery for Australian medical, legal, finance and real estate practices under compliance pressure.",
    categories: ["Startup"],
    tags: ["Startup", "B2B SaaS", "Security", "Encryption"],
    featured: true,
    link: { label: "mysecuresend.com.au", href: "https://mysecuresend.com.au" },
    media: ["mysecuresend/hero", "mysecuresend/outlook-plugin", "mysecuresend/features"],
    detail: {
      why:
        "Practices handling sensitive documents were still emailing them as ordinary attachments. Not from ignorance, from friction. Portals get ignored and new email clients never get adopted, so when people are busy they default to the inbox already open.",
      built: [
        "An encrypted file delivery product aimed squarely at practices that carry Notifiable Data Breach obligations. The compliance story is the product, not a feature of it.",
        "An Outlook add-in, so a practice sends securely without leaving the place it already sends everything from. Adoption dies at the context switch; this removes it.",
        "A 100-client go-to-market plan: outbound, an MSP channel, and a founding cohort.",
      ],
      how: [
        { label: "Attach", detail: "Compose in Gmail or Outlook 365 exactly as normal." },
        { label: "Encrypt", detail: "AES-256 applied on Sydney servers before the message leaves." },
        { label: "Send", detail: "Delivered from the practice's own domain, into their own sent folder." },
        { label: "Key", detail: "The password travels separately: SMS, email, or date of birth." },
        { label: "Discard", detail: "The file is deleted immediately. Nothing is retained after sending." },
      ],
      stack: ["Outlook add-in", "Encrypted delivery", "Go-to-market: outbound + MSP channel"],
      outcome: [
        "Live at mysecuresend.com.au, with published pricing and an Outlook add-in.",
        "Go-to-market plan defined to 100 clients across three routes.",
      ],
    },
  },
  {
    slug: "enterprise-agent-platform",
    title: "Enterprise AI Agent Platform",
    kind: "AI Agents · Architecture",
    summary:
      "A governed agent registry and publishing layer on AWS Bedrock AgentCore for a global wine company.",
    categories: ["AI Agents"],
    tags: ["AI Agents", "Architecture", "AWS", "Bedrock AgentCore", "MCP"],
    featured: true,
    detail: {
      why:
        "Agents were going to get built either way. Without somewhere to publish them, a way to route to them and an identity that follows the user, a large organisation ends up with a pile of one-off bots nobody owns and nobody can audit.",
      built: [
        "The architecture for the agent hub: a governed registry agents are published into, rather than a pile of one-off bots nobody owns.",
        "An orchestrator that routes over capabilities, not over agent names, so adding an agent is a registration, not a routing change.",
        "A deliberate read/write MCP split: a Redshift read path for everything analytical, and bespoke write MCPs per source system. Writes are the blast radius, so they never share a door with reads.",
        "OBO / JWT identity propagation end to end, so an agent acts as the user and inherits their permissions instead of a service account's.",
        "Multi-surface access: Copilot Studio, n8n and the portal all reach the same agents.",
        "Four open source and AWS platforms evaluated, three architecture options drawn, and a written recommendation: a fork of the aws-samples agent platform under MIT-0.",
        "A full L1 reference architecture document covering connection mechanics, portal administration and the AWS infrastructure.",
      ],
      how: [
        { label: "Publish", detail: "An agent is registered into a governed registry with its capabilities declared." },
        { label: "Route", detail: "The orchestrator dispatches over capabilities, not over agent names." },
        { label: "Authorise", detail: "OBO / JWT propagation carries the user's identity all the way down." },
        { label: "Reach", detail: "A Redshift read path and a knowledge base for reads; bespoke MCPs for writes." },
        { label: "Surface", detail: "The same agents are reachable from Copilot Studio, n8n and the portal." },
      ],
      stack: [
        "AWS Bedrock AgentCore",
        "MCP, read and write servers",
        "Amazon Redshift",
        "OBO / JWT identity propagation",
        "Copilot Studio · n8n · web portal",
      ],
      outcome: [
        "Recommendation accepted and the AgentCore runtime locked in with leadership.",
      ],
    },
  },
  {
    slug: "myprojects",
    title: "MyProjects",
    kind: "Apps · Architecture",
    summary:
      "An internal IT project portfolio platform replacing Wrike for around 195 users. Sole architect and engineer.",
    categories: ["Apps"],
    tags: ["Apps", "Architecture", "Next.js", "AWS"],
    featured: true,
    detail: {
      why:
        "An IT department was running its project portfolio on 195 Wrike licences that fit the way the tool worked rather than the way the team did.",
      built: [
        "The whole thing, alone: architecture, build, infrastructure and rollout for an IT PPM platform serving ~195 users.",
        "Azure AD SSO so it sits inside the identity people already have, with no separate account to forget.",
        "A CI/CD path with no long-lived AWS keys anywhere. GitHub Actions authenticating by OIDC, infrastructure in CloudFormation.",
        "An auto-sleep/wake system for the non-prod stack: environments nobody is using stop costing money at 6pm and are back before anyone needs them.",
      ],
      how: [
        { label: "Sign in", detail: "Azure AD SSO, so it sits inside the identity people already have." },
        { label: "Deploy", detail: "GitHub Actions authenticating by OIDC, with no long-lived AWS keys anywhere." },
        { label: "Sleep", detail: "Non-prod environments stop costing money out of hours and are back before anyone needs them." },
      ],
      stack: [
        "Next.js 14 · TypeScript · Tailwind",
        "Aurora Postgres",
        "Elastic Beanstalk / Docker",
        "Azure AD SSO via NextAuth v5",
        "GitHub Actions with OIDC",
        "CloudFormation",
      ],
      outcome: ["The org moved off 195 Wrike licences."],
    },
  },

  /* ───────────────────────── Everything else ───────────────────────── */
  {
    slug: "supplier-rationalisation-agent",
    title: "Supplier Rationalisation AI Agent",
    kind: "AI Agents",
    summary:
      "A Bedrock AgentCore agent over the enterprise warehouse and a contract-document knowledge base.",
    categories: ["AI Agents"],
    tags: ["AI Agents", "AWS", "Strands", "MCP", "Redshift"],
    detail: {
      why:
        "Supplier questions need both the numbers in the warehouse and the terms buried in the contracts. Answering them meant a person joining those two things by hand, every time.",
      built: [
        "An agent on Bedrock AgentCore Runtime, built with Strands, reasoning over supplier contracts in a Bedrock Knowledge Base and five years of spend data in the enterprise Redshift warehouse.",
        "Designed for trust: SSO entry, strictly read-only data access, full CloudWatch tracing, and advisory-only output with human sign-off.",
        "A Knowledge Base over the contract documents, so the agent can read the terms behind a number rather than just the number.",
        "A hard deterministic/LLM split. Every calculation runs in SQL and the model only interprets the result. No write-back.",
      ],
      stack: [
        "AWS Bedrock AgentCore Runtime",
        "Strands",
        "MCP server → Amazon Redshift",
        "Bedrock Knowledge Base",
      ],
      outcome: [
        "Spend and contract questions answered against live warehouse data, with the arithmetic in SQL where it can be checked.",
      ],
    },
  },
  {
    slug: "finops-teams-agent",
    title: "FinOps Teams Agent",
    kind: "AI Agents · POC",
    summary:
      "A Strands FinOps agent on Claude Haiku 4.5, natively surfaced in Microsoft Teams without Copilot Studio.",
    categories: ["AI Agents"],
    tags: ["AI Agents", "Strands", "Teams", "AWS"],
    detail: {
      why:
        "Cloud cost questions live in dashboards nobody opens. The question was whether an agent could answer them inside Teams, where people already are, without dragging Copilot Studio into the stack.",
      built: [
        "The whole proof of concept end to end: stood up the AWS account, a Microsoft 365 tenant and Azure Bot Service, then built the Strands based FinOps agent on Claude Haiku 4.5.",
        "Proved native Teams connectivity without Copilot Studio in the path.",
        "Worked around a Bedrock quota-provisioning defect by routing Strands to the Anthropic API, and kept the demo honest about it.",
        "Measured cold and warm latency at 16.6s and 11.3s, and documented both as a formal NFR gap for the platform roadmap rather than waving the demo through.",
      ],
      how: [
        { label: "Ask", detail: "A cost question lands in Teams." },
        { label: "Route", detail: "Azure Bot Service hands it to the Strands agent." },
        { label: "Reason", detail: "Claude Haiku 4.5, rerouted via the Anthropic API." },
        { label: "Answer", detail: "Back into the channel, with latency on the clock." },
      ],
      stack: ["Strands", "Claude Haiku 4.5", "Azure Bot Service", "Microsoft 365", "AWS"],
      outcome: [
        "Native Teams connectivity proven, and a measured latency gap filed as a formal NFR for the platform roadmap.",
      ],
    },
  },
  {
    slug: "n8n-voc-pipeline",
    title: "n8n VOC Pipeline",
    kind: "Automation",
    summary:
      "A voice-of-customer analysis pipeline on self-hosted n8n, validated on production data.",
    categories: ["Automation"],
    tags: ["Automation", "n8n", "EKS", "AWS"],
    detail: {
      why:
        "Voice-of-customer data was arriving faster than anyone could read it, and the tooling to analyse it did not exist internally.",
      built: [
        "An Amazon Bedrock Agents POC with per-winery knowledge bases to automate consumer feedback analysis, with supporting data pipelines on Bedrock, Glue and Redshift across dev, test and prod.",
        "A voice-of-customer analysis pipeline on self-hosted n8n running on EKS, then run against real production data rather than a sample.",
        "The cross-account networking underneath it: Transit Gateway routing and warehouse allowlisting, the unglamorous half that decides whether the pipeline exists at all.",
      ],
      stack: ["n8n (self-hosted, EKS)", "AWS Transit Gateway", "Data warehouse integration"],
      outcome: [
        "Validated on production data.",
        "Presented at townhall as a rapid prototyping workflow capability.",
      ],
    },
  },
  {
    slug: "workflow-automation-strategy",
    title: "Workflow Automation Strategy",
    kind: "Architecture",
    summary:
      "A key design decision setting the three-tier model for automation across the organisation.",
    categories: ["Automation"],
    tags: ["Architecture", "Automation", "AWS", "M365"],
    detail: {
      why:
        "Automation work was landing wherever the person who picked it up happened to be comfortable, which meant the same problem got three different answers depending on who was asked.",
      built: [
        "The key design decision that settled where automation work goes, so the answer stops depending on who is asked.",
        "Three tiers, each with a clear owner: Power Automate for M365 citizen development, self-hosted n8n on ECS Fargate for AI and integration workflows, and Step Functions for AWS-native orchestration.",
      ],
      stack: ["Power Automate", "n8n on ECS Fargate", "AWS Step Functions"],
      outcome: ["Adopted as the organisation's automation reference model."],
    },
  },
  {
    slug: "drip",
    title: "Drip",
    kind: "Apps · AI",
    summary: "A smart wardrobe app with AI outfit generation and a partner approval flow.",
    categories: ["Apps", "AI Agents"],
    tags: ["Apps", "AI", "React Native"],
    detail: {
      why:
        "A wardrobe full of clothes and the same three outfits on rotation. The problem is not owning options, it is seeing them.",
      built: [
        "AI outfit generation from the user's own wardrobe.",
        "An SVG mannequin that displays the generated outfit, with swipe-to-swap on any garment.",
        "A partner approval flow. The outfit goes to someone else before it goes out the door.",
      ],
      stack: ["React Native / Expo", "Supabase", "Claude API", "OpenWeather"],
      outcome: ["Working app with outfit generation, swap and approval end to end."],
    },
  },
  {
    slug: "jarvis-homelab",
    title: "Jarvis Homelab & Robotics",
    kind: "Hardware",
    summary: "A local agent stack on bare metal, and a small robot being built alongside it.",
    categories: ["Hardware"],
    tags: ["Hardware", "Robotics", "Self-hosted", "ESP32"],
    detail: {
      why:
        "Agents that stop working when a rate limit hits are not agents you can build a habit around. And the only way to learn robotics is to have something on the bench that does not work yet.",
      built: [
        "An Intel NUC running n8n, Ollama and Docker. Local agents and automations that owe nothing to anyone's API quota.",
        "A mini robot on a Waveshare ESP32-S3-Pico with an OLED display, and 3D-printed parts designed in OpenSCAD.",
        "A deliberate learning path rather than a pile of parts: ESP32 → Raspberry Pi 5 + Hailo NPU → ROS 2 → OpenCV → VLA models.",
      ],
      stack: [
        "Intel NUC · Docker",
        "n8n · Ollama",
        "Waveshare ESP32-S3-Pico · OLED",
        "OpenSCAD · 3D printing",
      ],
      outcome: [
        "A live local agent stack, and a robot build progressing through the path above.",
      ],
    },
  },
  {
    slug: "ai-voice-receptionist",
    title: "AI Voice Receptionist",
    kind: "AI Agents · POC",
    summary: "A phone receptionist that answers, understands and speaks, built for a clinic persona.",
    categories: ["AI Agents"],
    tags: ["AI Agents", "Twilio", "Node.js", "Voice"],
    detail: {
      why:
        "A clinic's phone rings whether or not anyone is free to answer it. The question was whether a voice agent could hold a real call at a latency people would tolerate.",
      built: [
        "A Twilio + Claude API + Amazon Polly phone receptionist in Node.js, running a medical clinic persona, prototyped as a MySecureSend product extension.",
        "Real-time call handling with a natural TTS voice. The latency budget is the whole problem in a voice agent, and it is what this proof of concept was built to test.",
      ],
      stack: ["Twilio", "Claude API", "Amazon Polly", "Node.js"],
      outcome: ["Working proof of concept handling live calls end to end."],
    },
  },
  {
    slug: "ai-enablement",
    title: "AI Enablement",
    kind: "Enablement",
    summary:
      "Org-wide AI enablement: a hackathon, a quarterly cadence, and an enterprise Claude rollout.",
    categories: ["AI Agents"],
    tags: ["Enablement", "Claude", "MCP", "Training"],
    detail: {
      why:
        "Handing an organisation a licence is not enablement. People need a reason to start, a rhythm that keeps them going, and a toolchain that actually runs on the locked-down laptop they were issued.",
      built: [
        "A 3-hour Claude hackathon designed to take people from Chat → Design → Code in one sitting.",
        "A quarterly AI and automation cadence across functions, so enablement is a rhythm rather than a launch.",
        "An enterprise Claude rollout, led end to end.",
        "Claude Code and MCP servers working on locked-down corporate Windows, the part everyone assumes is impossible until someone does it.",
      ],
      stack: ["Claude", "Claude Code", "MCP servers", "Corporate Windows (managed SOE)"],
      outcome: [
        "AI enablement running across functions on a quarterly cadence, with a working local agent toolchain on managed machines.",
      ],
    },
  },
  {
    slug: "speech-emotion-detection",
    title: "Speech Emotion Detection",
    kind: "Research · Honours thesis",
    summary: "Emotion detection from patient speech, using SVM and CNN classifiers.",
    categories: ["Research"],
    tags: ["Research", "ML", "Thesis"],
    detail: {
      why:
        "Clinical assessment relies on reading how a patient sounds, not only on what they say. That raises the question of how much of that signal a model can recover from the audio alone.",
      built: [
        "An honours thesis on detecting emotion from patient speech.",
        "SVM and CNN classifiers, compared against each other on the same task.",
      ],
      stack: ["Python", "SVM", "CNN", "Audio feature extraction"],
      outcome: ["Honours thesis completed."],
    },
  },
  {
    slug: "early-ml-web",
    title: "Early ML & Web Projects",
    kind: "Research · Apps",
    summary: "The projects that came first, where the ML and the full-stack habits started.",
    categories: ["Research", "Apps"],
    tags: ["Research", "Apps", "ML", "Python"],
    detail: {
      why:
        "The projects that came before there was a plan. Each one existed to answer a question about how something worked.",
      built: [
        "An FAQ chatbot on React + FastAPI.",
        "Heart Health Score, a risk score model built with XGBoost.",
        "The original Smart Wardrobe prototype, using deep learning. Drip is what it grew into.",
      ],
      stack: ["React", "FastAPI", "XGBoost", "Deep learning"],
      outcome: ["The groundwork the later projects are built on."],
    },
  },
];

export const FEATURED = PROJECTS.filter((project) => project.featured);

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** Categories that actually have projects, so the filter bar can never show a dead filter. */
export const ACTIVE_CATEGORIES = CATEGORIES.filter((category) =>
  PROJECTS.some((project) => project.categories.includes(category)),
);
