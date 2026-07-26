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

-- Row Level Security is enabled with no policies attached, which denies all
-- access (select/insert/update/delete) to both the anon and authenticated
-- roles by default. The contact form's Server Action writes using the
-- Supabase service role key, which always bypasses RLS, so submissions can
-- still be inserted without opening the table up to the browser.
alter table public.contacts enable row level security;
