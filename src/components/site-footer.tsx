import { ArrowUp, MapPin } from "lucide-react";

const exploreLinks = [
  { label: "Our story", href: "#our-story" },
  { label: "Collective", href: "#collective" },
  { label: "Workshops", href: "#workshops" },
  { label: "Programs", href: "#programs" },
  { label: "FAQ", href: "#faq" },
  { label: "Inquiries", href: "#inquiries" },
];

const programLinks = [
  { label: "Residency", meta: "8 weeks · Lisbon", href: "#programs" },
  { label: "Mentorship", meta: "6 months · Remote", href: "#programs" },
  { label: "Production Lab", meta: "12 weeks · Berlin", href: "#programs" },
];

const linkClass =
  "w-fit text-sm text-primary/65 underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:text-primary focus-visible:outline-none";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-white/[0.015]">
      <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-baseline gap-0.5 text-2xl font-medium tracking-[-0.04em] text-primary focus-visible:outline-none"
            >
              Prisma
              <span aria-hidden="true" className="text-sm text-primary/50">
                *
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary/60">
              A worldwide network of visual artists, filmmakers and storytellers, bound by passion — not by place.
              140+ members across 32 countries.
            </p>
            <a href="mailto:hello@prisma.art" className={`${linkClass} mt-5 inline-block text-primary`}>
              hello@prisma.art
            </a>
          </div>

          <nav aria-label="Explore" className="sm:col-span-1 lg:col-span-2">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/40">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programs" className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/40">Programs</h2>
            <ul className="mt-4 space-y-3">
              {programLinks.map((program) => (
                <li key={program.label}>
                  <a href={program.href} className="group flex w-fit flex-col focus-visible:outline-none">
                    <span className="text-sm text-primary/75 transition-colors group-hover:text-primary group-focus-visible:text-primary">
                      {program.label}
                    </span>
                    <span className="mt-0.5 text-xs text-primary/40">{program.meta}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/40">Studios</h2>
            <ul className="mt-4 space-y-3 text-sm text-primary/65">
              <li className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary/40" />
                <span>
                  <span className="text-primary/80">Lisbon</span> — Rua das Janelas Verdes, Santos
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary/40" />
                <span>
                  <span className="text-primary/80">Berlin</span> — Oranienstraße, Kreuzberg
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary/40" />
                <span>
                  <span className="text-primary/80">Amman</span> — Jabal Al Weibdeh arts quarter
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-primary/40">
              Studio visits by appointment for members and program applicants. Remote members are welcome
              everywhere.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs leading-relaxed text-primary/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Prisma Collective — a worldwide network of visual artists, filmmakers and storytellers.</p>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-2 whitespace-nowrap text-primary/70 transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
