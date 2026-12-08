-- RIKI PERSONAL DIGITAL PLATFORM: Initial Schema & RLS Policies (Indonesian Table Names)

-- 1. Pengaturan Situs (Identitas, Appearance, SEO Global)
create table if not exists public.pengaturan_situs (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null default 'Riki Iskandar',
  headline text not null default 'Design Engineer & Systems Architect',
  bio text not null default 'Building minimalist digital products and experimental interfaces.',
  location text default 'Indonesia',
  email text not null default 'hello@rikiiskandar.net',
  github_url text,
  linkedin_url text,
  x_url text,
  accent_color text not null default '#ffffff',
  theme_mode text not null default 'dark' check (theme_mode in ('dark', 'light', 'system')),
  seo_title text not null default 'Riki — Personal Digital Platform',
  seo_description text not null default 'Personal portfolio, experiments, and journal by Riki.',
  og_image_url text,
  updated_at timestamptz not null default now()
);

-- 2. Proyek & Eksperimen
create table if not exists public.proyek (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  description text,
  category text not null default 'project' check (category in ('project', 'experiment')),
  tech_stack text[] not null default '{}',
  live_url text,
  repo_url text,
  cover_image_url text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Jurnal & Artikel
create table if not exists public.jurnal (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  cover_image_url text,
  tags text[] not null default '{}',
  reading_time_minutes integer not null default 3,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Media (Referensi Supabase Storage)
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  storage_path text not null unique,
  public_url text not null,
  mime_type text not null,
  size_bytes bigint not null,
  alt_text text,
  created_at timestamptz not null default now()
);

-- 5. Analitik Pengunjung
create table if not exists public.analitik (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

-- 6. Pesan Kontak
create table if not exists public.pesan_kontak (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security on all tables
alter table public.pengaturan_situs enable row level security;
alter table public.proyek enable row level security;
alter table public.jurnal enable row level security;
alter table public.media enable row level security;
alter table public.analitik enable row level security;
alter table public.pesan_kontak enable row level security;

-- Public Read Policies (Least Privilege)
create policy "Publik bisa baca pengaturan_situs"
  on public.pengaturan_situs for select
  using (true);

create policy "Publik bisa baca proyek published"
  on public.proyek for select
  using (status = 'published');

create policy "Publik bisa baca jurnal published"
  on public.jurnal for select
  using (status = 'published');

create policy "Publik bisa baca media"
  on public.media for select
  using (true);

-- Public Insert Policies (Analitik & Form Kontak)
create policy "Publik bisa kirim analitik"
  on public.analitik for insert
  with check (true);

create policy "Publik bisa kirim pesan_kontak"
  on public.pesan_kontak for insert
  with check (true);

-- Authenticated Admin Policies
create policy "Admin bisa kelola pengaturan_situs"
  on public.pengaturan_situs for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin bisa kelola proyek"
  on public.proyek for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin bisa kelola jurnal"
  on public.jurnal for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin bisa kelola media"
  on public.media for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin bisa baca analitik"
  on public.analitik for select
  to authenticated
  using (true);

create policy "Admin bisa kelola pesan_kontak"
  on public.pesan_kontak for all
  to authenticated
  using (true)
  with check (true);

-- Seed default pengaturan_situs row
insert into public.pengaturan_situs (owner_name, headline, bio, email)
select
  'Riki Iskandar',
  'Design Engineer & Systems Architect',
  'Building minimalist digital products, resilient architectures, and experimental interfaces.',
  'hello@rikiiskandar.net'
where not exists (select 1 from public.pengaturan_situs);
