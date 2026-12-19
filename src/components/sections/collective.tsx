import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { requestJoin } from "@/lib/join";

interface Member {
  name: string;
  discipline: string;
  city: string;
  initials: string;
  since: string;
  tint: string;
  bio: string;
  focus: string[];
  work: { year: string; title: string; context: string }[];
  currently: string;
}

const members: Member[] = [
  {
    name: "Amara Okafor",
    discipline: "Photography & film",
    city: "Lagos",
    initials: "AO",
    since: "2021",
    tint: "from-amber-200/25 via-orange-500/10 to-transparent",
    bio: "Amara documents the changing rituals of West African coastal cities, working between medium-format film and moving image. Her frames are drawn to dusk, weather and the quiet choreography of people waiting.",
    focus: ["Medium-format film", "Portraits", "Coastal stories"],
    work: [
      { year: "2026", title: "Salt Season", context: "solo exhibition, Lagos" },
      { year: "2025", title: "Harmattan Light", context: "group show, Dakar" },
      { year: "2024", title: "After the Catch", context: "photo essay, The Continent" },
    ],
    currently: "Leading the Wild Light workshop in Lisbon and finishing a book on fishing communities.",
  },
  {
    name: "Léo Marchand",
    discipline: "Documentary film",
    city: "Marseille",
    initials: "LM",
    since: "2022",
    tint: "from-sky-300/20 via-blue-500/10 to-transparent",
    bio: "Léo makes slow, observational documentaries about ports, ferries and the people who keep them running. He teaches editing as a way of listening — to rhythm, to silence, to the moment a scene turns.",
    focus: ["Observational documentary", "Sound design", "Editing"],
    work: [
      { year: "2026", title: "Night Ferry", context: "feature documentary, in post-production" },
      { year: "2024", title: "Harbour Hours", context: "short film, FIDMarseille" },
      { year: "2023", title: "Quay 14", context: "installation with Marseille dock workers" },
    ],
    currently: "Cutting Night Ferry and mentoring in the Production Lab.",
  },
  {
    name: "Sana Iqbal",
    discipline: "Installation & textile",
    city: "Karachi",
    initials: "SI",
    since: "2022",
    tint: "from-rose-300/20 via-pink-500/10 to-transparent",
    bio: "Sana turns family cloth and found fabric into large printed and stitched installations, tracing how memory is carried, mended and handed down. Her studio practice moves between cyanotype, screen print and hand embroidery.",
    focus: ["Screen printing", "Textile", "Installation"],
    work: [
      { year: "2025", title: "What the Cloth Remembers", context: "solo installation, Karachi Biennale" },
      { year: "2024", title: "Mend / Carry", context: "print series" },
      { year: "2023", title: "Thresholds", context: "group show, Lahore" },
    ],
    currently: "Preparing Print as Memory in Karachi and researching natural indigo dyeing.",
  },
  {
    name: "Tomás Ferreira",
    discipline: "Fine art photography",
    city: "São Paulo",
    initials: "TF",
    since: "2023",
    tint: "from-emerald-300/20 via-teal-500/10 to-transparent",
    bio: "Tomás photographs architecture and the built environment as a form of social portraiture, from brutalist housing blocks to the riverbanks at the edge of the city. He works slowly with a large-format camera and makes books.",
    focus: ["Architecture", "Large format", "Photobooks"],
    work: [
      { year: "2025", title: "Concrete Biography", context: "photobook, Edições Aurora" },
      { year: "2024", title: "Marginal", context: "group show, São Paulo" },
      { year: "2023", title: "Rivers in the City", context: "public installation" },
    ],
    currently: "Teaching photobook editing and documenting the Pinheiros riverfront.",
  },
  {
    name: "Mei Tanaka",
    discipline: "Animation & illustration",
    city: "Kyoto",
    initials: "MT",
    since: "2024",
    tint: "from-violet-300/20 via-purple-500/10 to-transparent",
    bio: "Mei makes hand-drawn, frame-by-frame animation and illustrated essays about seasons, small objects and the cities in between them. Every film starts as a pencil test and a long walk.",
    focus: ["2D animation", "Illustrated essays", "Storyboarding"],
    work: [
      { year: "2026", title: "Paper Weather", context: "animated short, Rotterdam selection" },
      { year: "2024", title: "A Year of Rain", context: "illustrated essay" },
      { year: "2023", title: "Stationery", context: "zine series" },
    ],
    currently: "Animating a new short about the night trains of Kyoto.",
  },
  {
    name: "Noor Haddad",
    discipline: "Film & sound",
    city: "Amman",
    initials: "NH",
    since: "2024",
    tint: "from-yellow-200/20 via-amber-500/10 to-transparent",
    bio: "Noor records the sound of cities and the stories inside them, moving between documentary, sound art and narrative film. Her work asks what we hear before we decide what we are looking at.",
    focus: ["Location sound", "Field recording", "Short film"],
    work: [
      { year: "2026", title: "The Listening Frame", context: "live sound essay, touring" },
      { year: "2025", title: "Rooftops", context: "short film, Amman International Film Festival" },
      { year: "2024", title: "Sound of Steps", context: "sound installation" },
    ],
    currently: "Touring the sound essay and hosting The Listening Frame workshop in Amman.",
  },
];

const sectionLabel = "text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45";

export function Collective() {
  const [selected, setSelected] = useState<Member | null>(null);
  const skipRestoreFocus = useRef(false);

  const handleConnect = (member: Member) => {
    const note = `I'd like to connect with ${member.name} (${member.discipline}, ${member.city}).`;
    skipRestoreFocus.current = true;
    setSelected(null);
    // Let the dialog release its scroll lock before scrolling to the form.
    window.setTimeout(() => requestJoin("Join the collective", note), 140);
  };

  return (
    <section id="collective" aria-labelledby="collective-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">02 — Collective</p>
            <h2
              id="collective-title"
              className="mt-5 text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-6xl"
            >
              Artists in motion.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
            Photographers, filmmakers, animators and textile artists across six continents. Different practices,
            one shared hunger to keep getting better. Open a profile to see what each member is working on.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/25"
            >
              <div className={`relative flex aspect-[5/4] items-end bg-gradient-to-br p-5 ${member.tint}`}>
                <div
                  aria-hidden="true"
                  className="noise-overlay pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-5 text-[6.5rem] font-medium leading-none tracking-[-0.08em] text-primary/10 transition-colors duration-500 group-hover:text-primary/20 sm:text-[7.5rem]"
                >
                  {member.initials}
                </span>
                <div className="relative">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-primary">{member.name}</h3>
                  <p className="mt-1 text-sm text-primary/60">{member.discipline}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-4 pt-4">
                <p className="text-sm leading-relaxed text-primary/65">{member.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${member.name} focus areas`}>
                  {member.focus.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-primary/55"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-white/10 pt-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-primary/45">
                    {member.city} · Since {member.since}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(member)}
                    aria-label={`View profile for ${member.name}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                  >
                    View profile
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="max-h-[88svh] w-full gap-0 overflow-x-hidden overflow-y-auto rounded-3xl bg-[#12110f] p-0 text-primary ring-1 ring-white/15 [scrollbar-color:rgba(255,255,255,0.22)_transparent] [scrollbar-width:thin] sm:max-w-xl"
          onCloseAutoFocus={(event) => {
            if (skipRestoreFocus.current) {
              event.preventDefault();
              skipRestoreFocus.current = false;
            }
          }}
        >
          {selected && (
            <>
              <div className={`relative flex aspect-[16/7] items-end bg-gradient-to-br p-6 sm:p-7 ${selected.tint}`}>
                <div
                  aria-hidden="true"
                  className="noise-overlay pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-6 text-[7rem] font-medium leading-none tracking-[-0.08em] text-primary/10"
                >
                  {selected.initials}
                </span>
                <div className="relative pr-10">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-primary/55">{selected.discipline}</p>
                  <DialogTitle className="mt-2 text-2xl font-medium leading-tight tracking-[-0.03em] text-primary sm:text-3xl">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="mt-2 text-xs uppercase tracking-[0.18em] text-primary/50">
                    {selected.city} · Member since {selected.since}
                  </DialogDescription>
                </div>
              </div>

              <div className="flex flex-col gap-7 p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-primary/75 sm:text-base">{selected.bio}</p>

                <div>
                  <h4 className={sectionLabel}>Focus areas</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {selected.focus.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-primary/70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className={sectionLabel}>Selected work</h4>
                  <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                    {selected.work.map((item) => (
                      <li key={item.title} className="flex gap-4 py-3 text-sm leading-relaxed">
                        <span className="w-10 shrink-0 tabular-nums text-primary/40">{item.year}</span>
                        <span>
                          <span className="font-medium text-primary">{item.title}</span>{" "}
                          <span className="text-primary/55">— {item.context}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm leading-relaxed text-primary/65">
                  <span className="font-medium text-primary">Currently: </span>
                  {selected.currently}
                </p>

                <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-end">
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
                    onClick={() => handleConnect(selected)}
                    className="h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
                  >
                    Connect with {selected.name.split(" ")[0]}
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
