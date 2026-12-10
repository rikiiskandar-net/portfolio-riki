-- 0002_cms_sections.sql: Modular CMS tables for Hero, Gallery, Skills, Experiences, Social Media

-- Add hero_image_url & status_text to pengaturan_situs
alter table public.pengaturan_situs
  add column if not exists hero_image_url text,
  add column if not exists status_text text not null default 'Available for work';

-- 1. Galeri
create table if not exists public.galeri (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  image_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Keahlian (Skills)
create table if not exists public.keahlian (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level integer not null default 80 check (level >= 0 and level <= 100),
  color text not null default '#4285f4',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Pengalaman (Experiences)
create table if not exists public.pengalaman (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  place text not null,
  period text not null,
  description text not null default '',
  color text not null default '#4285f4',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Sosial Media
create table if not exists public.sosial_media (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  name text not null,
  username text not null,
  followers text not null default '0',
  url text not null default '#',
  color text not null default '#4285f4',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.galeri enable row level security;
alter table public.keahlian enable row level security;
alter table public.pengalaman enable row level security;
alter table public.sosial_media enable row level security;

-- Public Read Policies
create policy "Publik bisa baca galeri" on public.galeri for select using (true);
create policy "Publik bisa baca keahlian" on public.keahlian for select using (true);
create policy "Publik bisa baca pengalaman" on public.pengalaman for select using (true);
create policy "Publik bisa baca sosial_media" on public.sosial_media for select using (true);

-- Admin Full Access Policies
create policy "Admin bisa kelola galeri" on public.galeri for all to authenticated using (true) with check (true);
create policy "Admin bisa kelola keahlian" on public.keahlian for all to authenticated using (true) with check (true);
create policy "Admin bisa kelola pengalaman" on public.pengalaman for all to authenticated using (true) with check (true);
create policy "Admin bisa kelola sosial_media" on public.sosial_media for all to authenticated using (true) with check (true);

-- Storage bucket 'media' (public)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;
