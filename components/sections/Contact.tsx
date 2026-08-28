import { Magnetic } from "@/components/motion/Magnetic";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT, RESUME, SITE, SOCIALS } from "@/lib/site";

/**
 * No form. A form here would need a backend, a spam filter and somewhere for
 * the messages to go, and every one of those is a thing to maintain in
 * exchange for a worse experience than a mailto.
 */
export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">Contact</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">{SITE.location}</span>
        </div>

        <MaskReveal
          as="h2"
          className="mt-10 max-w-[15ch] font-display text-[clamp(30px,5.4vw,80px)] text-text"
          lines={["Got something", "worth building?"]}
        />

        <Reveal className="mt-12" delay={0.1}>
          <Magnetic radius={60} strength={0.22}>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group inline-block font-display text-[clamp(22px,4.4vw,62px)] text-text"
            >
              <span className="sweep">{CONTACT.email}</span>
              <span
                aria-hidden
                className="ml-3 inline-block text-accent-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:translate-x-1.5"
              >
                ↗
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal className="mt-14" delay={0.16}>
          <ul className="flex flex-wrap items-center gap-3">
            <li>
              <Magnetic radius={40}>
                <a href={RESUME.href} download className="btn">
                  {RESUME.label}
                  <span aria-hidden>↓</span>
                </a>
              </Magnetic>
            </li>
            {SOCIALS.filter((social) => social.label !== "Email").map((social) => (
              <li key={social.label}>
                <Magnetic radius={40}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn"
                  >
                    {social.label}
                    <span aria-hidden>↗</span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
