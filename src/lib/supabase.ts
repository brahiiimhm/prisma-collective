import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

/**
 * Browser Supabase client, or `null` when the project has no
 * VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY configured (demo mode).
 *
 * Only the publishable key belongs here. Access is enforced by the grants and
 * Row Level Security policies on `public.inquiries`.
 */
export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;
