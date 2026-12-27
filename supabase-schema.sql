-- Aora Thrills — Supabase Postgres Schema & Row-Level Security Policies
-- Run this script once in Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. 15-Second Visitor Enquiry Popup
create table if not exists public.visitor_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  destination text not null,
  people_count integer not null default 1,
  phone text not null
);

-- 2. Customize Packages & Customize All Treks Modal
create table if not exists public.custom_trip_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  mode text not null default 'package',
  trip_scope text not null default 'national',
  destination text not null,
  dates text,
  group_size text,
  name text not null,
  contact text not null
);

-- 3. Package Reservations / Bookings
create table if not exists public.package_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  package_id text,
  package_name text not null,
  destination text,
  departure_city text,
  sharing_tier text,
  guests integer not null default 1,
  pickup_point text,
  drop_point text,
  estimated_total_inr numeric not null default 0,
  lead_name text not null,
  phone text not null,
  email text
);

-- 4. Itinerary / Brochure Download Leads
create table if not exists public.brochure_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  package_id text,
  package_name text not null,
  destination text,
  guest_name text not null,
  phone text not null,
  age integer
);

-- 5. Guest Reviews & Feedback (Moderation: pending until owner approves)
create table if not exists public.guest_reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text,
  rating numeric(2,1) not null default 5 check (rating between 1 and 5),
  destination text,
  comment text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected'))
);

alter table public.guest_reviews
  add column if not exists status text not null default 'pending';

-- 6. Newsletter Subscribers (The Private Dispatch)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null
);

-- Enable Row-Level Security (RLS) on all tables
alter table public.visitor_enquiries enable row level security;
alter table public.custom_trip_requests enable row level security;
alter table public.package_bookings enable row level security;
alter table public.brochure_leads enable row level security;
alter table public.guest_reviews enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public Insert-Only Policies (visitors can submit leads; reads stay private in Supabase Dashboard)
drop policy if exists "Allow public insert visitor_enquiries" on public.visitor_enquiries;
create policy "Allow public insert visitor_enquiries"
  on public.visitor_enquiries for insert to anon, authenticated with check (true);

drop policy if exists "Allow public insert custom_trip_requests" on public.custom_trip_requests;
create policy "Allow public insert custom_trip_requests"
  on public.custom_trip_requests for insert to anon, authenticated with check (true);

drop policy if exists "Allow public insert package_bookings" on public.package_bookings;
create policy "Allow public insert package_bookings"
  on public.package_bookings for insert to anon, authenticated with check (true);

drop policy if exists "Allow public insert brochure_leads" on public.brochure_leads;
create policy "Allow public insert brochure_leads"
  on public.brochure_leads for insert to anon, authenticated with check (true);

drop policy if exists "Allow public insert guest_reviews" on public.guest_reviews;
create policy "Allow public insert guest_reviews"
  on public.guest_reviews for insert to anon, authenticated with check (true);

drop policy if exists "Allow public read approved guest_reviews" on public.guest_reviews;
create policy "Allow public read approved guest_reviews"
  on public.guest_reviews for select to anon, authenticated
  using (status = 'approved');

drop policy if exists "Allow public insert newsletter_subscribers" on public.newsletter_subscribers;
create policy "Allow public insert newsletter_subscribers"
  on public.newsletter_subscribers for insert to anon, authenticated with check (true);
