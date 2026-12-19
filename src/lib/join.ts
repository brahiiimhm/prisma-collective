export const INTEREST_OPTIONS = [
  "Join the collective",
  "Attend a workshop",
  "Apply to a program",
  "General inquiry",
] as const;

export type Interest = (typeof INTEREST_OPTIONS)[number];

export const DEFAULT_INTEREST: Interest = "Join the collective";

export const JOIN_EVENT = "prisma:join";

export interface JoinEventDetail {
  interest?: Interest;
  note?: string;
}

export function isInterest(value: unknown): value is Interest {
  return typeof value === "string" && (INTEREST_OPTIONS as readonly string[]).includes(value);
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Jump to the inquiry form, preselect an interest, and optionally prefill the
 * message (for example with a specific workshop or program). Used by the CTA
 * buttons in the Workshops and Programs sections.
 */
export function requestJoin(interest?: Interest, note?: string): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<JoinEventDetail>(JOIN_EVENT, { detail: { interest, note } }),
  );

  // Target the form card directly so the fields are on screen after the jump;
  // fall back to the section when the hero is reused without the form.
  (document.getElementById("join-form") ?? document.getElementById("inquiries"))?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}
