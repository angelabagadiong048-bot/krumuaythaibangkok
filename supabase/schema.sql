-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null unique,
  country text,
  interest text,
  lang text default 'en'
);

create table if not exists fight_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null, email text not null, phone text,
  event text, venue text, fight_date date, arrival date,
  nights int not null default 1,
  promote boolean not null default true,
  card_path text not null,
  lang text default 'en',
  status text not null default 'pending', -- pending | approved | rejected | paid
  amount int, payment_url text, note text
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  stripe_session text not null unique,
  product_id text not null,
  fight_request_id uuid references fight_requests(id),
  name text, email text, phone text,
  amount_paid int not null,
  full_price int,
  is_deposit boolean default false,
  lang text default 'en'
);

-- Lock the tables: only the server (service role key) can read or write.
alter table waitlist enable row level security;
alter table fight_requests enable row level security;
alter table bookings enable row level security;

-- Private bucket for fight cards.
insert into storage.buckets (id, name, public) values ('fight-cards', 'fight-cards', false)
on conflict (id) do nothing;
