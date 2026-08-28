import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame, DeviceFrame } from "@/components/media/Frames";
import { GridImage } from "@/components/media/GridImage";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink, Tag } from "@/components/ui";
import { asset, hasAsset, type MediaAsset } from "@/lib/media";
import { PROJECTS, projectBySlug } from "@/lib/projects";
import { SITE } from "@/lib/site";

type Params = { slug: string };

/** Every project gets a real, static, linkable page. */
export function generateStaticParams(): Params[] {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Not found" };

  const url = `${SITE.url}/work/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.title}, ${SITE.name}`,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title}, ${SITE.name}`,
      description: project.summary,
    },
  };
}

/**
 * A project, as a case study.
 *
 * The old version of this page was three bulleted lists under three headings,
 * which is a specification rather than a story. This one runs
 * problem → picture → build → mechanism → outcome, so the first thing a reader
 * meets is why the thing needed to exist at all.
 *
 * Projects with imagery give it real space. Projects without — most of the
 * enterprise work, where the screenshots would be confidential — lean on the
 * `how` flow instead, which is a diagram of the mechanism rather than a
 * decorative illustration standing in for one.
 */
export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  // Wraps, so the last project leads back to the first — a dead end at the
  // bottom of a detail page is a place visitors leave from.
  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const media = (project.media ?? []).filter(hasAsset).map(asset);

  return (
    <article className="pb-24 pt-[104px] md:pb-32">
      {/* ── Hero ── */}
      <header className="px-5 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <Reveal waitForBoot from="none">
            <Link href="/#archive" className="mono-label sweep text-muted hover:text-text">
              ← Archive
            </Link>
          </Reveal>

          <div className="mt-12 border-t border-line pt-6 md:mt-16">
            <Reveal waitForBoot delay={0.04} from="none">
              <p className="mono-label text-accent-text">{project.kind}</p>
            </Reveal>

            <MaskReveal
              as="h1"
              waitForBoot
              delay={0.08}
              className="mt-6 max-w-[18ch] font-display text-[clamp(36px,6.4vw,92px)] text-text"
              lines={[project.title]}
            />

            <Reveal waitForBoot delay={0.18} className="mt-8 max-w-[58ch]">
              <p className="text-[18px] leading-[1.6] text-muted md:text-[24px]">
                {project.summary}
              </p>
            </Reveal>

            <Reveal waitForBoot delay={0.26} className="mt-10">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                {project.link && (
                  <ArrowLink href={project.link.href}>{project.link.label}</ArrowLink>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ── Why it exists ── */}
      <section className="px-5 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <Marker index="01" label="Why it exists" />
          <MaskReveal
            as="p"
            className="mt-10 max-w-[24ch] font-display text-[clamp(24px,3.6vw,50px)] leading-[1.12] text-text"
            lines={splitSentences(project.detail.why)}
            stagger={0.07}
          />
        </div>
      </section>

      {/* ── The picture ── */}
      {media.length > 0 && <ProjectMedia media={media} title={project.title} />}

      {/* ── What I built ── */}
      <section className="px-5 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <Marker index="02" label="What I built" />
          <Stagger className="mt-10 grid max-w-[110ch] gap-x-10 gap-y-2 md:grid-cols-2" stagger={0.06}>
            {project.detail.built.map((item) => (
              <StaggerItem key={item}>
                <div className="flex gap-4 border-t border-line py-5">
                  <span aria-hidden className="mt-[10px] size-[6px] shrink-0 bg-accent" />
                  <p className="text-[15px] leading-[1.7] text-muted md:text-[17px]">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── How it works ── */}
      {project.detail.how && (
        <section className="px-5 pt-24 md:px-8 md:pt-36">
          <div className="mx-auto max-w-[1600px]">
            <Marker index="03" label="How it works" />
            <Stagger
              className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5"
              stagger={0.08}
            >
              {project.detail.how.map((step, i) => (
                <StaggerItem key={step.label}>
                  <div className="relative border-t border-line-strong pt-6">
                    <p className="mono-label text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-5 font-display text-[clamp(20px,2.2vw,28px)] text-text">
                      {step.label}
                    </p>
                    <p className="mt-3 max-w-[34ch] text-[14px] leading-[1.65] text-muted">
                      {step.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* ── Stack ── */}
      <section className="px-5 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <Marker index={project.detail.how ? "04" : "03"} label="Stack" />
          <Reveal className="mt-10">
            <ul className="flex flex-wrap gap-x-3 gap-y-3">
              {project.detail.stack.map((item) => (
                <li key={item} className="mono-label border border-line px-3 py-2 text-text">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Outcome ── */}
      <section className="px-5 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <Marker index={project.detail.how ? "05" : "04"} label="Outcome" />
          <Reveal className="mt-10">
            <div className="max-w-[64ch] border-l border-accent pl-6">
              {project.detail.outcome.map((item) => (
                <p
                  key={item}
                  className="mb-4 text-[16px] leading-[1.7] text-text last:mb-0 md:text-[20px]"
                >
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Next ── */}
      <section className="px-5 pt-28 md:px-8 md:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <Link href={`/work/${next.slug}`} className="group block border-t border-line pt-6">
              <span className="mono-label text-muted">Next project</span>
              <span className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <span className="font-display text-[clamp(28px,5vw,68px)] text-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {next.title}
                </span>
                <span
                  aria-hidden
                  className="text-[clamp(24px,4vw,52px)] leading-none text-accent-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:translate-x-2"
                >
                  ↗
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </article>
  );
}

/** The numbered rule that opens each part of the case study. */
function Marker({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="mono-label text-accent-text">{index}</span>
      <span className="h-px flex-1 bg-line" />
      <span className="mono-label text-muted">{label}</span>
    </div>
  );
}

/**
 * Media treatment, chosen by shape rather than configured per project.
 *
 * A portrait capture is a phone and gets a device; anything landscape is a
 * screen and gets a browser. Getting this from the asset's own aspect ratio
 * means adding a screenshot to `lib/media.ts` is the only step — no component
 * has to be told what kind of picture arrived.
 */
function ProjectMedia({ media, title }: { media: MediaAsset[]; title: string }) {
  const [lead, ...rest] = media;
  const portrait = lead.height > lead.width;

  return (
    <section className="px-5 pt-24 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1600px]">
        {portrait ? (
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] lg:gap-20">
            <div className="mx-auto w-[240px] sm:w-[300px] lg:mx-0 lg:w-full lg:max-w-[340px]">
              <DeviceFrame asset={lead} sizes="(max-width: 1024px) 300px, 340px" />
            </div>
            <div className="flex flex-col gap-8">
              {rest.slice(0, 2).map((item) => (
                <BrowserFrame
                  key={item.key}
                  asset={item}
                  label={item.key.split("/")[0]}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  maxRatio="16 / 9"
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            <GridImage
              asset={lead}
              sizes="(max-width: 768px) 100vw, 92vw"
              ratio="16 / 9"
              caption={`${title}, from the live product.`}
            />
            {rest.length > 0 && (
              <div className="mt-8 grid gap-8 lg:grid-cols-2">
                {rest.slice(0, 2).map((item) => (
                  <BrowserFrame
                    key={item.key}
                    asset={item}
                    label={item.key.split("/")[0]}
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    maxRatio="16 / 10"
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/**
 * Break a "why" paragraph into display lines.
 *
 * The mask reveal animates per line, and lines are a design decision — so this
 * splits on sentence boundaries and then on a comfortable width, rather than
 * letting the viewport decide where a 50px headline wraps.
 */
function splitSentences(text: string): string[] {
  const parts = text.split(/(?<=[.!?—])\s+/);
  const lines: string[] = [];
  for (const part of parts) {
    if (part.length <= 46) {
      lines.push(part);
      continue;
    }
    const words = part.split(" ");
    let line = "";
    for (const word of words) {
      if ((line + " " + word).trim().length > 46) {
        lines.push(line.trim());
        line = word;
      } else {
        line = `${line} ${word}`;
      }
    }
    if (line.trim()) lines.push(line.trim());
  }
  return lines;
}
