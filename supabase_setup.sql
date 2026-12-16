-- Run this in your Supabase project → SQL Editor

create table if not exists assessments (
  id uuid default gen_random_uuid() primary key,
  email text,
  sprs_score integer not null,
  risk_level text not null,
  practices_at_risk integer not null,
  answers jsonb not null default '{}',
  environment text,
  created_at timestamptz default now()
);

-- Allow anonymous inserts (for the free assessment with no login required)
alter table assessments enable row level security;

create policy "Anyone can insert assessments"
  on assessments for insert
  with check (true);

-- Only authenticated users (you, the admin) can read assessments
create policy "Authenticated users can read assessments"
  on assessments for select
  using (auth.role() = 'authenticated');
