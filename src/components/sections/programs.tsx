import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarClock, Check, CircleDollarSign, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { requestJoin } from "@/lib/join";

interface Program {
  id: string;
  title: string;
  meta: string;
  description: string;
  note: string;
  overview: string;
  deadline: string;
  location: string;
  cohort: string;
  fee: string;
  facts: { label: string; value: string }[];
  structure: { period: string; title: string; body: string }[];
  included: string[];
  audience: string;
  apply: string;
}

const programs: Program[] = [
  {
    id: "01",
    title: "Residency",
    meta: "8 weeks · Lisbon",
    description:
      "A studio of your own, a production grant and uninterrupted time to push a project past its edges. The cohort closes with a public showing.",
    note: "I'd like to apply to the 8-week Residency in Lisbon.",
    overview:
      "Eight weeks in the Lisbon studio with your own desk and access to the darkroom, sound booth and edit suite, plus a €1,200 production grant to spend on your project. Weeks are shaped around your own work, with weekly one-to-one sessions, Friday peer critiques and a public showing in the final week.",
    deadline: "Applications close 15 Feb 2027 · cohort runs 5 Apr – 30 May 2027",
    location: "Lisbon, Portugal",
    cohort: "10 artists",
    fee: "€850 · sliding scale and travel bursaries available",
    facts: [
      { label: "Cohort", value: "10 artists" },
      { label: "Grant", value: "€1,200 per artist" },
      { label: "Studio", value: "Private desk, darkroom, sound booth, edit suite" },
      { label: "Showing", value: "Public exhibition in week 8" },
    ],
    structure: [
      {
        period: "Weeks 1–2",
        title: "Arrive & frame",
        body: "Settle into the studio, define the question your project is asking, and map what you need to make it. Short studio visits from two members help sharpen the plan.",
      },
      {
        period: "Weeks 3–6",
        title: "Make & critique",
        body: "Production time with weekly one-to-one sessions, peer critiques every Friday, and optional technical inductions in the darkroom, sound booth and edit suite.",
      },
      {
        period: "Weeks 7–8",
        title: "Finish & show",
        body: "Edit, sequence and install your work for a public showing in the studio, with an open critique led by two visiting artists and full documentation of the exhibition.",
      },
    ],
    included: [
      "Private studio desk and shared darkroom, sound booth and edit suite",
      "€1,200 production grant per artist",
      "Weekly one-to-one mentoring and Friday peer critiques",
      "Public end-of-cohort showing with professional documentation",
      "Travel bursary of up to €350 for artists travelling from outside Europe",
    ],
    audience:
      "Visual artists, filmmakers, photographers and makers with a project they are ready to push forward. No degree is required — the panel looks at work and intent.",
    apply:
      "Send the form below with a short note about your project. We reply within three working days with a link to upload a portfolio (up to 10 works) and a one-page project outline. Shortlisted artists are invited to a 20-minute conversation before places are confirmed.",
  },
  {
    id: "02",
    title: "Mentorship",
    meta: "6 months · Remote",
    description:
      "One-to-one guidance from a senior member of the collective, with monthly critiques, honest feedback and a plan built around your practice.",
    note: "I'd like to apply to the 6-month Mentorship programme (remote).",
    overview:
      "Six months of one-to-one guidance from a senior member matched to your discipline and ambitions. Monthly 60-minute critiques are paired with written notes and small assignments between sessions, plus one session with a second mentor halfway through to pressure-test the work from another angle.",
    deadline: "Rolling intake · most mentors begin within two weeks of acceptance",
    location: "Remote · video calls and shared notes",
    cohort: "24 artists per intake",
    fee: "€420 total, or three instalments of €140 · sliding scale €180–€420",
    facts: [
      { label: "Sessions", value: "Six monthly 60-minute calls + one guest session" },
      { label: "Between sessions", value: "Written feedback and small assignments" },
      { label: "Matching", value: "Based on practice, medium and goals" },
      { label: "Language", value: "English; Arabic, Portuguese and German on request" },
    ],
    structure: [
      {
        period: "Month 1",
        title: "Take stock",
        body: "A first conversation to map your practice, deadlines and the questions you want to hold yourself to. You leave with a short written plan for the six months.",
      },
      {
        period: "Months 2–4",
        title: "Build & test",
        body: "Monthly critiques of work in progress with exercises, references and reading chosen for you. Feedback lands in shared notes within 48 hours of each call.",
      },
      {
        period: "Month 5",
        title: "Second opinion",
        body: "A session with a second mentor from a different discipline to catch blind spots and open new directions.",
      },
      {
        period: "Month 6",
        title: "Plan the next year",
        body: "Sequence a portfolio, draft a 12-month calendar and decide what to apply for, publish or show next — with a final review of your application materials.",
      },
    ],
    included: [
      "Six monthly 60-minute one-to-one sessions with your matched mentor",
      "One session with a second mentor in month five",
      "Written feedback and shared notes after every session",
      "A 12-month development plan and portfolio review",
      "Priority invitation to one in-person collective gathering",
    ],
    audience:
      "Early- to mid-career photographers, filmmakers, animators, writers and artists who want sustained, candid feedback — wherever they live.",
    apply:
      "Send the form below describing your practice and what you want help with. We reply within three working days to arrange a short first conversation, and matches are usually made within a week.",
  },
  {
    id: "03",
    title: "Production Lab",
    meta: "12 weeks · Berlin",
    description:
      "A small crew, shared equipment and a finished short film or photo essay at the end. For storytellers ready to ship work that travels.",
    note: "I'd like to apply to the 12-week Production Lab in Berlin.",
    overview:
      "Twelve weeks to take a project from treatment to finished piece with a crew beside you. Participants are grouped into teams of four with shared access to cinema cameras, lights, sound kit and an edit suite — and a producer sits in on the weekly check-in to keep schedules and budgets honest.",
    deadline: "Applications close 22 Jan 2027 · lab runs 8 Mar – 28 May 2027",
    location: "Berlin, Germany",
    cohort: "12 participants · 3 crews",
    fee: "€640 · sliding scale and two full bursaries available",
    facts: [
      { label: "Output", value: "Finished short film or photo essay" },
      { label: "Kit", value: "Cinema cameras, lenses, lights, audio, edit suite" },
      { label: "Crews", value: "Four people, rotating producer role" },
      { label: "Premiere", value: "Public screening in the Berlin studio, week 12" },
    ],
    structure: [
      {
        period: "Weeks 1–2",
        title: "Treatment & crew",
        body: "Shape the idea into a one-page treatment and a realistic budget, then form crews of four with a rotating producer. Guest sessions cover producing and location scouting.",
      },
      {
        period: "Weeks 3–8",
        title: "Production",
        body: "Shoot with shared kit, review dailies every week and troubleshoot with your producer. Mid-point guest workshops cover lighting, location sound and working with contributors.",
      },
      {
        period: "Weeks 9–12",
        title: "Post & premiere",
        body: "Edit, colour and mix in the lab's suite. The lab closes with a public premiere in the Berlin studio and a finished master of each project.",
      },
    ],
    included: [
      "Shared production kit: cinema cameras, lenses, lights and audio recorders",
      "Edit suite and colour grading sessions",
      "Weekly check-in with a producer",
      "A small production stipend per finished project",
      "Public premiere in the Berlin studio and a screening-ready master",
    ],
    audience:
      "Storytellers with a short film, documentary or photo essay they are ready to finish. Some experience with a camera is expected; you do not need to have completed a film before.",
    apply:
      "Send the form below with one paragraph about the project you want to finish. We reply within three working days with a treatment template and a deadline for a 10-minute pitch with two prospective crew members.",
  },
];

const labelClass = "text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45";

export function Programs() {
  const [selected, setSelected] = useState<Program | null>(null);
  const skipRestoreFocus = useRef(false);

  const handleApply = (program: Program) => {
    skipRestoreFocus.current = true;
    setSelected(null);
    // Let the dialog release its scroll lock before scrolling to the form.
    window.setTimeout(() => requestJoin("Apply to a program", program.note), 140);
  };

  return (
    <section id="programs" aria-labelledby="programs-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">04 — Programs</p>
            <h2
              id="programs-title"
              className="mt-5 text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-6xl"
            >
              Make room for your practice.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
            Three ways to go deeper with the collective — each built around time, critique and finished work. Open
            a program for its structure, dates, fees and funding.
          </p>
        </div>

        <div className="mt-12 border-t border-white/10">
          {programs.map((program) => (
            <article
              key={program.id}
              className="grid gap-5 border-b border-white/10 py-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary/35 lg:col-span-1">
                {program.id}
              </p>
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-primary sm:text-3xl">{program.title}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-primary/50">{program.meta}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-primary/65 sm:text-base">{program.description}</p>
                <p className="mt-3 inline-flex items-start gap-2 text-xs leading-relaxed text-primary/45">
                  <CalendarClock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                  {program.deadline}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setSelected(program)}
                  aria-haspopup="dialog"
                  aria-label={`View details for ${program.title}`}
                  className="h-10 rounded-full border-white/20 bg-transparent px-5 text-sm font-medium text-primary hover:bg-white/10 hover:text-primary"
                >
                  Details
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => requestJoin("Apply to a program", program.note)}
                  className="h-10 rounded-full border-primary/30 bg-transparent px-5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Apply
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-relaxed text-primary/60 sm:grid-cols-3 sm:p-6">
          <p>
            <span className="font-medium text-primary">Reviewed by members.</span> Every application is read by a
            small panel of collective artists, not an algorithm.
          </p>
          <p>
            <span className="font-medium text-primary">Cost is never a closed door.</span> Sliding-scale fees and
            full bursaries are available — mention it in your note; there is no separate form.
          </p>
          <p>
            <span className="font-medium text-primary">One form for everything.</span> Choose a program or write
            freely; we reply within three working days with the next step.
          </p>
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="max-h-[88svh] w-full gap-0 overflow-x-hidden overflow-y-auto rounded-3xl bg-[#12110f] p-0 text-primary ring-1 ring-white/15 [scrollbar-color:rgba(255,255,255,0.22)_transparent] [scrollbar-width:thin] sm:max-w-2xl"
          onCloseAutoFocus={(event) => {
            if (skipRestoreFocus.current) {
              event.preventDefault();
              skipRestoreFocus.current = false;
            }
          }}
        >
          {selected && (
            <>
              <div className="relative border-b border-white/10 bg-gradient-to-br from-primary/[0.10] via-transparent to-transparent p-6 pr-12 sm:p-8 sm:pr-14">
                <p className="text-[11px] uppercase tracking-[0.22em] text-primary/50">
                  Program {selected.id} · {selected.meta}
                </p>
                <DialogTitle className="mt-3 text-2xl font-medium leading-tight tracking-[-0.03em] text-primary sm:text-3xl">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-primary/60">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    {selected.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users aria-hidden="true" className="size-3.5" />
                    {selected.cohort}
                  </span>
                </DialogDescription>
              </div>

              <div className="flex flex-col gap-8 p-6 sm:p-8">
                <div>
                  <p className="inline-flex items-start gap-2 rounded-2xl border border-primary/20 bg-primary/[0.06] px-4 py-3 text-sm leading-relaxed text-primary/85">
                    <CalendarClock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/60" />
                    <span>
                      <span className="font-medium text-primary">Dates &amp; deadline: </span>
                      {selected.deadline}
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-primary/75 sm:text-base">{selected.overview}</p>
                </div>

                <dl className="grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-4">
                  {selected.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary/40">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-snug text-primary/80">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <h4 className={labelClass}>How it unfolds</h4>
                  <ol className="mt-4 space-y-4">
                    {selected.structure.map((step) => (
                      <li key={step.title} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                        <span className="w-24 shrink-0 pt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary/40">
                          {step.period}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-primary">{step.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-primary/65">{step.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h4 className={labelClass}>What&apos;s included</h4>
                    <ul className="mt-3 space-y-2.5">
                      {selected.included.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-primary/70">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/50" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className={labelClass}>Who it&apos;s for</dt>
                      <dd className="mt-1.5 leading-relaxed text-primary/70">{selected.audience}</dd>
                    </div>
                    <div>
                      <dt className={labelClass}>Fee &amp; funding</dt>
                      <dd className="mt-1.5 flex gap-2 leading-relaxed text-primary/70">
                        <CircleDollarSign aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary/40" />
                        <span>{selected.fee}</span>
                      </dd>
                    </div>
                    <div>
                      <dt className={labelClass}>How to apply</dt>
                      <dd className="mt-1.5 leading-relaxed text-primary/70">{selected.apply}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-primary/45">
                    Questions first? Write to{" "}
                    <a
                      href="mailto:hello@prisma.art"
                      className="text-primary/70 underline decoration-primary/30 underline-offset-4 hover:text-primary"
                    >
                      hello@prisma.art
                    </a>
                    .
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelected(null)}
                      className="h-10 rounded-full border-white/20 bg-transparent px-5 text-sm font-medium text-primary hover:bg-white/10 hover:text-primary"
                    >
                      Close
                    </Button>
                    <Button
                      type="button"
                      onClick={() => handleApply(selected)}
                      className="h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
                    >
                      Apply for {selected.title}
                      <ArrowUpRight aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
