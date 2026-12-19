import { ArrowDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need a formal art education to join?",
    answer:
      "No. The collective is a mix of self-taught, university-trained and returning artists, and the panel looks at work and intent rather than qualifications. If you are unsure where you fit, choose “General inquiry” in the form and a member will point you in the right direction.",
  },
  {
    question: "What does it cost to be part of the collective?",
    answer:
      "Membership itself is free. Members share work in progress, join monthly critiques and hear first about open calls, exhibitions and paid opportunities. Workshops and programs charge a fee so that the artists leading them and the studios hosting them are paid fairly.",
  },
  {
    question: "How does the sliding scale work?",
    answer:
      "Every workshop keeps two half-price seats, and each program reserves reduced-fee places plus full bursaries. Mention in your note that cost is a barrier and what you could contribute — the program lead decides, and it never affects whether your application is accepted.",
  },
  {
    question: "Can I take part from outside Lisbon, Berlin or Amman?",
    answer:
      "Yes. The Listening Frame workshop runs in hybrid format, Mentorship is built for remote members, and several critiques and talks happen online. The Residency and Production Lab are in person, with a travel bursary of up to €350 for each so that distance is less of a barrier.",
  },
  {
    question: "What happens after I send the form on this page?",
    answer:
      "In this demo, your submission is saved only in your own browser — nothing is emailed. In the real studio, a member reads each note within three working days and replies with the next step: a workshop syllabus, an application link for a program, or a short conversation about joining the collective.",
  },
  {
    question: "How firm are the dates, prices and locations?",
    answer:
      "Venues and final schedules are confirmed four weeks before a workshop and six weeks before a program, and accepted participants are told first if anything changes. If a workshop is cancelled or moved, fees are fully transferable or refundable.",
  },
  {
    question: "Can I propose a workshop, screening or collaboration?",
    answer:
      "Gladly. Choose “General inquiry” and tell us what you have in mind. Members have co-produced exhibitions, screenings and workshops with universities, galleries, film festivals and community spaces — we are always open to a good room full of curious people.",
  },
  {
    question: "Is there accessibility or language support?",
    answer:
      "Our studios are step-free or can move to step-free venues on request, and workshop materials can be supplied in advance in English, Arabic, Portuguese or German. Tell us what you need in your note and we will follow up to confirm the details.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-white/10">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary/45">05 — FAQ</p>
            <h2
              id="faq-title"
              className="mt-5 text-balance text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl"
            >
              Questions, answered.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
              Fees, funding, remote participation and what actually happens after you press send. If your question
              is not here, write to us — a real person replies.
            </p>
            <a
              href="#join-form"
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Ask us directly
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-white/10">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="gap-6 py-5 text-left text-base font-medium leading-snug tracking-[-0.01em] text-primary hover:no-underline sm:text-lg **:data-[slot=accordion-trigger-icon]:text-primary/45">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-8 text-sm leading-relaxed text-primary/65 sm:text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
