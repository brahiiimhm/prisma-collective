import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { JoinForm } from "@/components/join-form";

const nextSteps = [
  {
    title: "We read your note",
    body: "A member of the collective reads every message and replies from hello@prisma.art within three working days.",
  },
  {
    title: "We talk it through",
    body: "If it looks like a fit, we suggest a 20-minute call or a few emails to understand your work and what you need.",
  },
  {
    title: "You get a clear next step",
    body: "A confirmed seat, an application link with a real deadline, or an introduction to members working near you.",
  },
];

export function Inquiries() {
  return (
    <section id="inquiries" aria-labelledby="inquiries-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">06 — Inquiries</p>
            <h2
              id="inquiries-title"
              className="mt-5 text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl"
            >
              Join the lab.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
              Tell us who you are and what you want to make. Whether you are applying to a program, reserving a
              workshop seat or simply curious, every note is read by a person in the collective.
            </p>

            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45">
                What happens next
              </h3>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="mt-0.5 text-xs font-medium tabular-nums text-primary/35">0{index + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-primary">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-primary/60">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="mt-10 space-y-5 border-t border-white/10 pt-8 text-sm">
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/45" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-primary/40">Email</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:hello@prisma.art"
                      className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:text-primary focus-visible:outline-none"
                    >
                      hello@prisma.art
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/45" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-primary/40">Response time</dt>
                  <dd className="mt-1 text-primary/70">Within three working days, Monday to Friday</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/45" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-primary/40">Studios</dt>
                  <dd className="mt-1 text-primary/70">Lisbon · Berlin · Amman · Remote</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/45" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-primary/40">Before you write</dt>
                  <dd className="mt-1 text-primary/70">
                    <a
                      href="#faq"
                      className="underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      Read the FAQ
                    </a>{" "}
                    for fees, funding and remote options
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div id="join-form" className="scroll-mt-4 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] sm:p-8 lg:p-10">
              <JoinForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
