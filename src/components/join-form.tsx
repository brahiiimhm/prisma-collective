import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquiryStorage, saveInquiry, type Inquiry, type InquiryStorage } from "@/lib/inquiries";
import {
  DEFAULT_INTEREST,
  INTEREST_OPTIONS,
  JOIN_EVENT,
  isInterest,
  type Interest,
  type JoinEventDetail,
} from "@/lib/join";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_MAX = 120;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 5000;

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type Submission = { inquiry: Inquiry; storage: InquiryStorage };

function createReference(): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
  return `PR-${random}`;
}

const labelClass = "text-[11px] font-medium uppercase tracking-[0.18em] text-primary/60";
const fieldClass =
  "h-11 rounded-xl border-white/15 bg-white/[0.03] px-3.5 text-sm text-primary placeholder:text-primary/35 focus-visible:border-primary/60 focus-visible:ring-primary/20 aria-invalid:border-destructive/70 aria-invalid:ring-destructive/20 md:text-sm";

export function JoinForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<Interest>(DEFAULT_INTEREST);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const focusTimer = useRef<number | null>(null);

  // "Reserve a seat" / "Apply" buttons ask the form to preselect an interest and prefill a note.
  useEffect(() => {
    const onJoinRequest = (event: Event) => {
      const detail = (event as CustomEvent<JoinEventDetail>).detail ?? {};
      if (isInterest(detail.interest)) setInterest(detail.interest);
      if (detail.note) {
        setMessage(detail.note);
        setErrors((previous) => ({ ...previous, message: undefined }));
      }
      // Bring the form back if the confirmation panel was showing.
      setSubmission(null);
      setSubmitError(null);

      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
      focusTimer.current = window.setTimeout(() => {
        nameRef.current?.focus({ preventScroll: true });
      }, 450);
    };

    window.addEventListener(JOIN_EVENT, onJoinRequest);
    return () => {
      window.removeEventListener(JOIN_EVENT, onJoinRequest);
      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    };
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) next.name = "Please tell us your name.";
    else if (trimmedName.length > NAME_MAX) next.name = `Please keep your name under ${NAME_MAX} characters.`;

    if (!trimmedEmail) next.email = "Please add an email address so we can reply.";
    else if (trimmedEmail.length > EMAIL_MAX) next.email = "That email address is too long.";
    else if (!EMAIL_PATTERN.test(trimmedEmail)) next.email = "That email address doesn't look right.";

    if (!trimmedMessage) next.message = "Tell us a little about what you're looking for.";
    else if (trimmedMessage.length < 10) next.message = "Please write at least 10 characters.";
    else if (trimmedMessage.length > MESSAGE_MAX)
      next.message = `Please keep your message under ${MESSAGE_MAX.toLocaleString("en-US")} characters.`;

    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const inquiry: Inquiry = {
      reference: createReference(),
      name: name.trim(),
      email: email.trim(),
      interest,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    setSubmitError(null);
    setSubmitting(true);
    const result = await saveInquiry(inquiry);
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setSubmission({ inquiry, storage: result.storage });
  };

  const handleReset = () => {
    setSubmission(null);
    setSubmitError(null);
    setName("");
    setEmail("");
    setMessage("");
    setInterest(DEFAULT_INTEREST);
    setErrors({});
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 50);
  };

  if (submission) {
    const { inquiry, storage } = submission;
    const firstName = inquiry.name.split(/\s+/)[0];
    return (
      <div role="status" aria-live="polite" className="flex min-h-[26rem] flex-col items-start justify-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-primary sm:text-3xl">
          You&apos;re in, {firstName}.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-primary/65 sm:text-base">
          Your request — <span className="text-primary">{inquiry.interest}</span> — is saved under reference{" "}
          <span className="text-primary">{inquiry.reference}</span>. We&apos;ll reply to{" "}
          <span className="break-all text-primary">{inquiry.email}</span> within three working days.
        </p>
        <ol className="mt-6 w-full max-w-md space-y-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-primary/60">
          <li className="flex gap-3">
            <span className="mt-0.5 text-xs font-medium tabular-nums text-primary/35">01</span>
            <span>A member reads your note and replies from hello@prisma.art.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 text-xs font-medium tabular-nums text-primary/35">02</span>
            <span>
              If it looks like a fit, we suggest a short call or send the next step for your interest — no
              commitment.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-0.5 text-xs font-medium tabular-nums text-primary/35">03</span>
            <span>
              {storage === "database"
                ? "Your inquiry is saved in our database; nothing has been emailed automatically."
                : "This demo keeps your submission only in this browser; nothing has been emailed."}
            </span>
          </li>
        </ol>
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          className="mt-8 h-10 rounded-full border-primary/30 bg-transparent px-5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-5">
        <h3 className="text-lg font-medium tracking-[-0.01em] text-primary">Start a conversation</h3>
        <p className="text-xs text-primary/40">Takes about two minutes</p>
      </div>
      <form
        noValidate
        onSubmit={handleSubmit}
        aria-label="Join the lab or send an inquiry"
        className="flex flex-col gap-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className={labelClass}>
              Name
            </Label>
            <Input
              ref={nameRef}
              id="name"
              name="name"
              autoComplete="name"
              maxLength={NAME_MAX}
              placeholder="Your full name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setSubmitError(null);
                if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
              }}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={fieldClass}
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className={labelClass}>
              Email
            </Label>
            <Input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              maxLength={EMAIL_MAX}
              placeholder="you@studio.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubmitError(null);
                if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
              }}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={fieldClass}
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="interest" className={labelClass}>
            I&apos;m interested in
          </Label>
          <Select
            value={interest}
            onValueChange={(value) => {
              if (isInterest(value)) {
                setInterest(value);
                setSubmitError(null);
              }
            }}
          >
            <SelectTrigger
              id="interest"
              className="h-11 w-full rounded-xl border-white/15 bg-white/[0.03] px-3.5 text-sm text-primary data-[size=default]:h-11 focus-visible:border-primary/60 focus-visible:ring-primary/20"
            >
              <SelectValue placeholder="Choose a topic" />
            </SelectTrigger>
            <SelectContent
              position="popper"
              className="w-(--radix-select-trigger-width) rounded-xl bg-[#171614] text-primary ring-1 ring-white/10"
            >
              {INTEREST_OPTIONS.map((option) => (
                <SelectItem key={option} value={option} className="focus:bg-white/10 focus:text-primary">
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <Label htmlFor="message" className={labelClass}>
              Message
            </Label>
            <span className="text-[11px] text-primary/35">
              {message.trim().length.toLocaleString("en-US")} / {MESSAGE_MAX.toLocaleString("en-US")} characters
            </span>
          </div>
          <Textarea
            id="message"
            name="message"
            rows={4}
            maxLength={MESSAGE_MAX}
            placeholder="Tell us about your practice, or ask us anything."
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setSubmitError(null);
              if (errors.message) setErrors((previous) => ({ ...previous, message: undefined }));
            }}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="min-h-28 rounded-xl border-white/15 bg-white/[0.03] px-3.5 py-3 text-sm text-primary placeholder:text-primary/35 focus-visible:border-primary/60 focus-visible:ring-primary/20 aria-invalid:border-destructive/70 aria-invalid:ring-destructive/20 md:text-sm"
          />
          {errors.message && (
            <p id="message-error" className="text-xs text-destructive">
              {errors.message}
            </p>
          )}
        </div>

        {submitError && (
          <p
            role="alert"
            className="rounded-xl border border-destructive/35 bg-destructive/10 px-4 py-3 text-sm leading-relaxed text-destructive"
          >
            {submitError}
          </p>
        )}

        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            aria-busy={submitting || undefined}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/85"
          >
            {submitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send inquiry
                <ArrowRight aria-hidden="true" />
              </>
            )}
          </Button>
          <p className="text-xs leading-relaxed text-primary/40">
            {inquiryStorage === "database"
              ? "Saved securely — we only use your email to reply."
              : "Demo mode — submissions are stored only in this browser."}
          </p>
        </div>
      </form>
    </>
  );
}
