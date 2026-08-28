import { CONTACT, RESUME, SITE, SOCIALS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-ground">
      <div className="mx-auto max-w-[1600px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-muted">
            © {new Date().getFullYear()} {SITE.name}, {SITE.location}
          </p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <a href={RESUME.href} download className="mono-label sweep text-muted transition-colors hover:text-text">
                {RESUME.label}
              </a>
            </li>
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="mono-label sweep text-muted transition-colors hover:text-text"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mono-label mt-8 text-muted">
          Built with Next.js, Tailwind, Framer Motion and a WebGL2 field.{" "}
          <a href={`mailto:${CONTACT.email}`} className="sweep">
            {CONTACT.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
