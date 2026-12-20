-- Inquiries submitted from the public "Join the lab" form (#join-form).
--
-- Access model: the browser (anon / authenticated roles, using the
-- publishable key) may only INSERT. Reading, editing and deleting inquiries
-- is intentionally left to the Dashboard / service role. RLS is enabled and
-- the single policy is insert-only; table CHECK constraints mirror the
-- form's validation so bad rows are rejected even if the client is bypassed.
--
-- Re-runnable: paste into the Supabase SQL Editor and press Run.

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^PR-[A-Z0-9]{6}$'),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (
    char_length(email) <= 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'
  ),
  interest text not null check (
    interest in (
      'Join the collective',
      'Attend a workshop',
      'Apply to a program',
      'General inquiry'
    )
  ),
  message text not null check (char_length(message) between 10 and 5000),
  created_at timestamptz not null default now()
);

comment on table public.inquiries is
  'Inquiries from the public Join form (#join-form). Insert-only for anon/authenticated.';

alter table public.inquiries enable row level security;

-- Explicit Data API grants: insert only, no select/update/delete for public roles.
grant usage on schema public to anon, authenticated;
revoke all on table public.inquiries from anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;

drop policy if exists "Anyone can submit an inquiry" on public.inquiries;
create policy "Anyone can submit an inquiry"
on public.inquiries
for insert
to anon, authenticated
with check (true);

-- Make the table visible to the Data API right away.
notify pgrst, 'reload schema';
