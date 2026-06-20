-- Runway Hair Design — Supabase schema
-- Run this in the Supabase SQL editor after creating your project.

-- Stylist profiles linked to auth.users
create table public.stylist_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  slug text not null unique,
  name text not null,
  title text not null default '',
  bio text not null default '',
  specialties text[] not null default '{}',
  image_url text,
  gallery_urls text[] not null default '{}',
  booking_url text,
  years_experience integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger stylist_profiles_updated_at
  before update on public.stylist_profiles
  for each row execute function public.handle_updated_at();

-- Row Level Security
alter table public.stylist_profiles enable row level security;

-- Anyone can read published profiles
create policy "Public profiles are viewable by everyone"
  on public.stylist_profiles for select
  using (true);

-- Stylists can insert their own profile
create policy "Users can insert their own profile"
  on public.stylist_profiles for insert
  with check (auth.uid() = user_id);

-- Stylists can update only their own profile
create policy "Users can update their own profile"
  on public.stylist_profiles for update
  using (auth.uid() = user_id);

-- Stylists can delete only their own profile
create policy "Users can delete their own profile"
  on public.stylist_profiles for delete
  using (auth.uid() = user_id);

-- Storage bucket for stylist photos (create in Supabase dashboard)
-- Bucket name: stylist-photos
-- Public: true
-- Allowed MIME types: image/jpeg, image/png, image/webp