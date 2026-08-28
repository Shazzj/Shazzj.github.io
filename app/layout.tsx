import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE, CONTACT } from "@/lib/site";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import { Boot } from "@/components/Boot";
import { ChapterRail } from "@/components/ChapterRail";
import { Cursor } from "@/components/Cursor";
import { FieldCanvasLazy } from "@/components/FieldCanvasLazy";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ScrollMeter } from "@/components/ScrollMeter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StaticField } from "@/components/StaticField";

/**
 * Display: a tight grotesk. Headlines run at -0.035em, so it has to hold up.
 *
 * Every family here lists only the weights the CSS actually asks for — the
 * base layer sets headings to 600 and nothing else reaches for another cut.
 * next/font preloads each weight as its own file, so an unused one is a real
 * request on the critical path.
 */
const displayFont = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
  weight: ["600"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400"],
});

/** Every label, tag, index and piece of metadata on the site is set in this. */
const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
  weight: ["500"],
});

const TITLE = `${SITE.name}, ${SITE.role}`;
const DESCRIPTION =
  "Shaz is a Melbourne engineer and architect building AI agents, automation pipelines and full-stack products, from enterprise AWS Bedrock AgentCore platforms to shipped iOS apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s, ${SITE.name}` },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "AI agents",
    "AWS Bedrock AgentCore",
    "MCP servers",
    "automation",
    "n8n",
    "solution architect",
    "Next.js",
    "React Native",
    "Melbourne engineer",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_AU",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  // Matches --ground in the dark palette, which is the default.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090A" },
    { media: "(prefers-color-scheme: light)", color: "#08090A" },
  ],
};

/**
 * Search engines get the person, not the page. Everything here is already in
 * `lib/site.ts` — this is a projection of it, not a second copy.
 */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    email: `mailto:${CONTACT.email}`,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    sameAs: [CONTACT.linkedin],
    knowsAbout: [
      "AI agents",
      "AWS Bedrock AgentCore",
      "Model Context Protocol",
      "Solution architecture",
      "Workflow automation",
      "Full-stack product engineering",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AU"
      data-theme="dark"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Before paint, before any bundle: otherwise a visitor who chose light
            gets a dark flash on every navigation. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <JsonLd />
      </head>
      {/* No background on <body>. A negative-z-index child paints above the
          *root* element's background but below every in-flow element's own —
          including body's — so a background here would bury the field. <html>
          carries the ground colour instead. */}
      <body className="font-sans text-text antialiased">
        <StaticField />
        <FieldCanvasLazy />
        <SmoothScroll>
          <Boot />
          <Cursor />
          <ScrollMeter />
          <ChapterRail />
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
