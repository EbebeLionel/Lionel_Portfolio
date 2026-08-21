-- Run this once against your Neon database (SQL Editor in the Neon console,
-- or `psql "$DATABASE_URL" -f sql/schema.sql`) before the contact form can
-- persist submissions. Safe to re-run.

create table if not exists contact_submissions (
  id serial primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  ip text,
  created_at timestamptz not null default now()
);
