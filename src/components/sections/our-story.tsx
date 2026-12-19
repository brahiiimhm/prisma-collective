const stats = [
  { value: "140+", label: "Artists in the collective" },
  { value: "32", label: "Countries represented" },
  { value: "60+", label: "Workshops a year" },
  { value: "12", label: "Residencies hosted" },
];

const principles = [
  {
    title: "Perspective over polish",
    body: "We look for a point of view, not a perfect portfolio. What you notice — and how you show it — matters more than where you trained.",
  },
  {
    title: "Craft in public",
    body: "Workshares, open critiques and unfinished work are welcome here. Feedback is specific, generous and never about taste for its own sake.",
  },
  {
    title: "Access, not gatekeeping",
    body: "Sliding-scale seats, travel bursaries and funded places keep the rooms open. Talent is everywhere; opportunity should be too.",
  },
];

const milestones = [
  { year: "2021", text: "Prisma starts as a portfolio exchange between nine artists in five cities." },
  { year: "2023", text: "First Lisbon residency; the collective grows to forty members." },
  { year: "2024", text: "Studios open in Berlin and Amman; workshop alumni pass 1,000." },
  { year: "2026", text: "140+ members in 32 countries; the Production Lab launches in Berlin." },
];

export function OurStory() {
  return (
    <section id="our-story" aria-labelledby="our-story-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">01 — Our story</p>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h2
            id="our-story-title"
            className="text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-6xl lg:col-span-7 lg:text-7xl"
          >
            Bound by passion, not by place.
          </h2>
          <div className="flex flex-col gap-5 text-sm leading-relaxed text-primary/65 sm:text-base lg:col-span-5 lg:pt-2">
            <p>
              Prisma began as a handful of artists trading portfolios across time zones. Today it is a worldwide
              network of visual artists, filmmakers and storytellers who believe potential is unlocked through
              shared perspective.
            </p>
            <p>
              We do not hand out labels. We build rooms — physical and digital — where work gets made, honest
              critique is given, and careers move forward together.
            </p>
            <p>
              The name says it plainly: one beam of light goes in, a spectrum comes out. Our members share a hunger
              to make things, and each one bends it differently.
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 sm:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="text-sm text-primary/55">{stat.label}</dt>
              <dd className="text-4xl font-medium tracking-[-0.04em] text-primary sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45">How we work</h3>
            <ol className="mt-6 space-y-6">
              {principles.map((principle, index) => (
                <li key={principle.title} className="flex gap-4">
                  <span className="mt-1 text-xs font-medium tabular-nums text-primary/35">0{index + 1}</span>
                  <div>
                    <h4 className="text-lg font-medium tracking-[-0.01em] text-primary">{principle.title}</h4>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-primary/65">{principle.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary/45">Milestones</h3>
            <ol className="mt-6 border-l border-white/10">
              {milestones.map((milestone) => (
                <li key={milestone.year} className="relative pb-7 pl-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-1 top-1.5 size-2 rounded-full border border-primary/60 bg-background"
                  />
                  <p className="text-sm font-medium tabular-nums text-primary">{milestone.year}</p>
                  <p className="mt-1 text-sm leading-relaxed text-primary/65">{milestone.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
