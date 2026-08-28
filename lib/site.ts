/**
 * Everything about Shaz that isn't a project. Projects live in `projects.ts`.
 *
 * Anything marked TODO is a guess and needs confirming before this goes to a
 * real domain — a wrong social link is worse than no social link.
 */

export const SITE = {
  name: "Shaz",
  /**
   * Used for canonical URLs, OG tags and the sitemap. Currently the GitHub
   * Pages user site; swap once a custom domain is attached, and nothing else
   * needs touching, since every reference derives from this one value.
   */
  url: "https://shazzj.github.io",
  location: "Melbourne, Australia",
  role: "Engineer & Architect",
  positioning:
    "I build AI agents, automation, and products, from enterprise AWS to App Store",
} as const;

export const CONTACT = {
  email: "shazerjang@gmail.com",
  linkedin: "https://www.linkedin.com/in/shazer-jang/",
} as const;

export const RESUME = {
  label: "Resume",
  /** Served from public/. The docx is the verified copy checked into the repo. */
  href: "/Shazer_Jang_Resume.docx",
} as const;

export const SOCIALS = [
  { label: "LinkedIn", href: CONTACT.linkedin },
  { label: "Email", href: `mailto:${CONTACT.email}` },
] as const;

/**
 * The chapter nav.
 *
 * `desktop: false` keeps an item out of the top bar but in the mobile overlay,
 * where there is room for the full list. Origin is the first thing you scroll
 * into, so it does not need to compete for space in the bar; Contact gets its
 * own button rather than a link, because it is the one action on the page.
 */
export const NAV = [
  { label: "Origin", id: "origin", desktop: false },
  { label: "Enterprise", id: "enterprise", desktop: true },
  { label: "Products", id: "products", desktop: true },
  { label: "Hardware", id: "hardware", desktop: true },
  { label: "Archive", id: "archive", desktop: true },
  { label: "About", id: "about", desktop: true },
  { label: "Contact", id: "contact", desktop: false },
] as const;

/** The capability ticker under the hero. Short, mono, no adjectives. */
export const TICKER = [
  "AI agents",
  "Agentic architecture",
  "AWS Bedrock AgentCore",
  "MCP servers",
  "Automation pipelines",
  "n8n",
  "Next.js",
  "React Native",
  "TypeScript",
  "Solution architecture",
  "Robotics",
] as const;

export const ABOUT = {
  bio: [
    "I'm Shaz, an engineer and architect in Melbourne. I design and build agentic systems for the enterprise by day, and ship products the rest of the time.",
    "Most of my work sits where architecture meets shipping: someone has to write the design decision, and then someone has to make the thing exist. I prefer being both. Two startups run alongside that.",
  ],
  focus: [
    {
      title: "Agentic systems on AWS",
      body: "Governed agent platforms on Bedrock AgentCore: registries, capability routing, read/write MCP separation, and identity that propagates all the way down.",
    },
    {
      title: "Products, end to end",
      body: "Two startups: StickIt and MySecureSend. Architecture, build, billing, analytics and go to market. The whole thing, not just the frontend.",
    },
    {
      title: "Robotics",
      body: "A homelab and a small robot: ESP32 now, then Raspberry Pi 5 with a Hailo NPU, ROS 2, OpenCV and eventually VLA models.",
    },
  ],
  stack: [
    {
      group: "AI & agents",
      items: [
        "Claude API",
        "AWS Bedrock AgentCore",
        "Strands",
        "MCP",
        "Knowledge Bases",
        "Ollama",
      ],
    },
    {
      group: "Product",
      items: ["TypeScript", "Next.js", "React", "React Native / Expo", "Tailwind", "Supabase"],
    },
    {
      group: "Cloud & data",
      items: [
        "AWS",
        "Redshift",
        "Aurora Postgres",
        "ECS / EKS / Fargate",
        "CloudFormation",
        "GitHub Actions OIDC",
      ],
    },
    {
      group: "Automation",
      items: ["n8n", "Step Functions", "Power Automate", "Docker", "Twilio"],
    },
    {
      group: "Hardware",
      items: ["ESP32-S3", "Raspberry Pi", "OpenSCAD", "3D printing", "ROS 2 (learning)"],
    },
  ],
} as const;
