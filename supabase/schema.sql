-- Contact form submissions.
-- Run this in the Supabase SQL editor (or via the CLI) for your project.

create extension if not exists pgcrypto;

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text not null,
  details text not null,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

-- Public contact form, no auth: anyone can submit an inquiry (via the
-- anon/publishable key), as long as the row passes basic sanity checks
-- mirroring the app's zod validation. Nobody can read, update, or delete
-- existing rows through the API — submissions are write-only from the client.
create policy "Anyone can submit a valid contact inquiry"
  on public.contacts
  for insert
  to anon
  with check (
    char_length(name) between 2 and 100
    and char_length(email) between 3 and 320
    and position('@' in email) > 1
    and (phone is null or char_length(phone) <= 30)
    and char_length(service) between 1 and 200
    and char_length(details) between 20 and 2000
  );

grant insert on public.contacts to anon;
