import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, CalendarDays, Check, Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { requestJoin } from "@/lib/join";

interface Workshop {
  date: string;
  title: string;
  host: string;
  location: string;
  format: string;
  description: string;
  overview: string;
  price: string;
  seats: string;
  times: string;
  audience: string;
  bring: string;
  includes: string[];
  schedule: { day: string; title: string; body: string }[];
}

const workshops: Workshop[] = [
  {
    date: "16 Jan 2027",
    title: "Wild Light: Shooting on Location",
    host: "with Amara Okafor",
    location: "Lisbon, Portugal",
    format: "3-day intensive",
    description:
      "Shoot at golden hour along the Atlantic coast, then edit together in the studio. A hands-on week of framing, patience and available light.",
    overview:
      "Three days built around one question: how do you make photographs with the light that is actually there? Mornings are for looking and technique in the studio; afternoons and one full sunset session are spent shooting on location along the coast, with Amara looking over your shoulder and reviewing frames on the spot.",
    price: "€240",
    seats: "8 of 16 seats left",
    times: "10:00–17:00 each day, plus a sunset field session on day two (weather permitting).",
    audience:
      "Photographers at any stage who want to slow down and work with available light. Any camera is welcome — 35mm, medium format or digital.",
    bring:
      "A camera you know well and a notebook. Sturdy shoes for coastal walks, a warm layer for the evening session, and a roll or card you don't mind filling.",
    includes: [
      "Three days of guided fieldwork and studio time with Amara Okafor",
      "Access to the Lisbon studio's film-scanning and contact-print station",
      "A one-to-one editing session and a printed contact sheet of your final sequence",
      "Lunch each day and a reader with essays on light and place",
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Light as material",
        body: "Reading weather, exposure and direction. Shooting exercises in the studio courtyard, then an afternoon walk around the neighbourhood with a single lens.",
      },
      {
        day: "Day 2",
        title: "Golden hour on the coast",
        body: "A field day along the Atlantic cliffs: framing under pressure, waiting for light, and making a six-frame story from one location. Sunset review on the beach.",
      },
      {
        day: "Day 3",
        title: "Edit together",
        body: "Selects, sequencing and honest group critique in the studio. You leave with a finished six-frame sequence and a printed contact sheet.",
      },
    ],
  },
  {
    date: "6 Feb 2027",
    title: "The Listening Frame: Sound & Story",
    host: "with Noor Haddad",
    location: "Amman, Jordan",
    format: "2-day hybrid",
    description:
      "Field recording, interview craft and the quiet decisions that make a scene feel alive. Bring a story you have been circling for months.",
    overview:
      "Sound is half of every film and most of how a place feels. Over two days we practise listening deliberately — to streets, rooms, voices and silence — and learn how to record and shape that material into a short story. Join in person at the Amman studio or live online, with guided recording assignments for both rooms.",
    price: "€150",
    seats: "11 of 20 seats left",
    times: "09:30–17:00 (Amman time) on both days. Online participants join the same live sessions and receive recordings for 30 days.",
    audience:
      "Filmmakers, podcasters, sound artists and writers curious about story through sound. No prior audio experience is needed.",
    bring:
      "Headphones are essential. A phone recorder is fine; bring a field recorder if you have one. In Amman, comfortable shoes for a downtown recording walk. Online, a quiet room and a story you have been circling.",
    includes: [
      "Two days of live sessions in person in Amman or online",
      "Field-recording kit loan for in-person participants",
      "A listening pack and preparation guide sent a week before",
      "Personal feedback on your three-minute sound piece",
      "Session recordings available for 30 days after the workshop",
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Listening as a skill",
        body: "Microphones, levels and the ethics of recording people. Afternoon recording walk through downtown Amman (or your own neighbourhood if joining online).",
      },
      {
        day: "Day 2",
        title: "Story from sound",
        body: "Interview craft, layering and editing a three-minute piece. We finish with a group listening session and individual notes from Noor.",
      },
    ],
  },
  {
    date: "20 Mar 2027",
    title: "Print as Memory: Textile & Image",
    host: "with Sana Iqbal",
    location: "Karachi, Pakistan",
    format: "4-day studio",
    description:
      "Turn photographs and found cloth into printed, stitched and dyed works. Chemistry, composition and texture, with space for slow making.",
    overview:
      "A slow, hands-on studio week that treats cloth as a surface for memory. You will translate photographs into cyanotypes and screen prints, layer them with hand stitch and natural dye, and finish at least one resolved piece to take home. All chemistry, screens and materials are provided.",
    price: "€290",
    seats: "5 of 12 seats left",
    times: "10:00–16:30 each day, with the studio open until 18:00 on days two and three for drying and stitching.",
    audience:
      "Artists working in photography, textile, print or mixed media. Beginners are welcome; the only requirement is patience with process.",
    bring:
      "A small set of personal photographs or a piece of family cloth you are willing to print over, plus clothes that can get stained. Everything else is supplied.",
    includes: [
      "All print and dye chemistry, screens, cloth and embroidery materials",
      "Four days of shared studio access with Sana Iqbal",
      "Two one-to-one tutorials and a final studio critique",
      "Your finished piece, documented by a studio photographer",
      "A tea and lunch break each day",
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Image to surface",
        body: "Choosing photographs, preparing digital negatives and coating screens. First cyanotype tests on paper and cloth.",
      },
      {
        day: "Day 2",
        title: "Light and cloth",
        body: "Cyanotype exposures and screen printing onto natural fabrics, with a session on mordants and plant dyes.",
      },
      {
        day: "Day 3",
        title: "Stitch and layer",
        body: "Hand embroidery, appliqué and composition — learning when to add and when to stop. Studio open late for drying.",
      },
      {
        day: "Day 4",
        title: "Finish and hang",
        body: "Binding, finishing and hanging your work, followed by a group critique and photographs of the finished pieces.",
      },
    ],
  },
];

const labelClass = "text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45";

function reserveNote(workshop: Workshop): string {
  return `I'd like to reserve a seat for “${workshop.title}” (${workshop.date}, ${workshop.location}).`;
}

export function Workshops() {
  const [selected, setSelected] = useState<Workshop | null>(null);
  const skipRestoreFocus = useRef(false);

  const handleReserve = (workshop: Workshop) => {
    skipRestoreFocus.current = true;
    setSelected(null);
    // Let the dialog release its scroll lock before scrolling to the form.
    window.setTimeout(() => requestJoin("Attend a workshop", reserveNote(workshop)), 140);
  };

  return (
    <section id="workshops" aria-labelledby="workshops-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">03 — Workshops</p>
            <h2
              id="workshops-title"
              className="mt-5 text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-6xl"
            >
              Learn in the field.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
            Small, focused groups led by members of the collective. Open any card for the full syllabus, what to
            bring and what is included — or reserve a seat and we will reply with the next steps.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {workshops.map((workshop) => (
            <article
              key={workshop.title}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/25"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-sm text-primary">
                  <CalendarDays aria-hidden="true" className="size-4 text-primary/50" />
                  {workshop.date}
                </p>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary/55">
                  {workshop.format}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-medium leading-tight tracking-[-0.02em] text-primary">
                {workshop.title}
              </h3>
              <p className="mt-1.5 text-sm text-primary/50">{workshop.host}</p>
              <p className="mt-4 text-sm leading-relaxed text-primary/65">{workshop.description}</p>

              <button
                type="button"
                onClick={() => setSelected(workshop)}
                aria-haspopup="dialog"
                aria-label={`View full syllabus and details for ${workshop.title}`}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full text-[11px] font-medium uppercase tracking-[0.18em] text-primary/70 underline decoration-primary/25 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary focus-visible:text-primary focus-visible:outline-none"
              >
                <BookOpen aria-hidden="true" className="size-3.5" />
                Syllabus &amp; details
              </button>

              <div className="flex-1" />

              <p className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-primary/50">
                <MapPin aria-hidden="true" className="size-3.5" />
                {workshop.location}
              </p>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-lg font-medium text-primary">{workshop.price}</p>
                  <p className="text-xs text-primary/50">{workshop.seats}</p>
                </div>
                <Button
                  type="button"
                  size="lg"
                  onClick={() => requestJoin("Attend a workshop", reserveNote(workshop))}
                  className="h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
                >
                  Reserve a seat
                  <ArrowUpRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm leading-relaxed text-primary/60">
          <Users aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary/45" />
          <span>
            <span className="font-medium text-primary">Sliding scale:</span> every workshop keeps two half-price seats
            for students, early-career artists and anyone facing financial hardship. Say so in your note — it never
            affects your place.
          </span>
        </p>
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
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary/70">
                    <CalendarDays aria-hidden="true" className="size-3.5" />
                    {selected.date}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary/55">
                    {selected.format}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary/55">
                    {selected.seats}
                  </span>
                </div>
                <DialogTitle className="mt-5 text-2xl font-medium leading-tight tracking-[-0.03em] text-primary sm:text-3xl">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm text-primary/60">
                  {selected.host} · {selected.location}
                </DialogDescription>
              </div>

              <div className="flex flex-col gap-8 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-primary/75 sm:text-base">{selected.overview}</p>

                <div>
                  <h4 className={labelClass}>What you&apos;ll do</h4>
                  <ol className="mt-4 space-y-4">
                    {selected.schedule.map((step) => (
                      <li key={step.day} className="flex gap-4">
                        <span className="w-12 shrink-0 pt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary/40">
                          {step.day}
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
                      {selected.includes.map((item) => (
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
                      <dt className={labelClass}>What to bring</dt>
                      <dd className="mt-1.5 leading-relaxed text-primary/70">{selected.bring}</dd>
                    </div>
                    <div>
                      <dt className={labelClass}>Times</dt>
                      <dd className="mt-1.5 flex gap-2 leading-relaxed text-primary/70">
                        <Clock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary/40" />
                        <span>{selected.times}</span>
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm leading-relaxed text-primary/65">
                  <span className="font-medium text-primary">Fee: {selected.price}.</span> Two half-price seats are
                  set aside for students, early-career artists and anyone facing hardship — mention it in your note.
                </p>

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
                      onClick={() => handleReserve(selected)}
                      className="h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
                    >
                      Reserve a seat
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
