import type { Interest } from "@/lib/join";
import { supabase } from "@/lib/supabase";

/** Where demo-mode submissions are kept when Supabase is not configured. */
export const INQUIRY_STORAGE_KEY = "prisma:inquiries";
const MAX_STORED = 25;

export interface Inquiry {
  reference: string;
  name: string;
  email: string;
  interest: Interest;
  message: string;
  createdAt: string;
}

export type InquiryStorage = "database" | "local";

/** "database" once Supabase env vars are set; "local" is the no-backend demo fallback. */
export const inquiryStorage: InquiryStorage = supabase ? "database" : "local";

function readLocalInquiries(): Inquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRY_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Inquiry[]) : [];
  } catch {
    return [];
  }
}

function saveLocalInquiry(inquiry: Inquiry): void {
  try {
    const next = [...readLocalInquiries(), inquiry].slice(-MAX_STORED);
    window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode, quota); the confirmation still works for this session.
  }
}

export type SaveInquiryResult =
  | { ok: true; storage: InquiryStorage }
  | { ok: false; error: string };

/**
 * Persist an inquiry. With Supabase configured it inserts into
 * `public.inquiries` through the Data API (insert-only); otherwise it keeps
 * the submission in this browser as a demo fallback.
 */
export async function saveInquiry(inquiry: Inquiry): Promise<SaveInquiryResult> {
  if (!supabase) {
    saveLocalInquiry(inquiry);
    return { ok: true, storage: "local" };
  }

  try {
    // No .select(): the browser only has INSERT, and the reference is
    // generated client-side, so a minimal 201 response is all we need.
    const { error } = await supabase.from("inquiries").insert({
      reference: inquiry.reference,
      name: inquiry.name,
      email: inquiry.email,
      interest: inquiry.interest,
      message: inquiry.message,
    });

    if (error) {
      console.error("Supabase rejected the inquiry:", error.message);
      return {
        ok: false,
        error: "We couldn't save your inquiry. Please try again, or email hello@prisma.art.",
      };
    }
  } catch (caught) {
    console.error("Could not reach Supabase:", caught);
    return {
      ok: false,
      error: "We couldn't reach the database. Check your connection and try again, or email hello@prisma.art.",
    };
  }

  return { ok: true, storage: "database" };
}
