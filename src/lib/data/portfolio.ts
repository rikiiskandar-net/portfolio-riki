import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { JournalEntry, Project, SiteSettings } from '@/types/database';

function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase public environment variables.');
  }

  return createSupabaseClient(url, key);
}

const DEFAULT_SETTINGS: SiteSettings = {
  id: 'default',
  owner_name: 'Riki Iskandar',
  headline: 'Design Engineer & Systems Architect',
  bio: 'Building minimalist digital products, resilient architectures, and experimental interfaces.',
  location: 'Indonesia',
  email: 'hello@rikiiskandar.net',
  github_url: 'https://github.com/rikiiskandar-net',
  linkedin_url: null,
  x_url: null,
  accent_color: '#ffffff',
  theme_mode: 'dark',
  seo_title: 'Riki — Personal Digital Platform',
  seo_description: 'Personal portfolio, experiments, and journal by Riki Iskandar.',
  og_image_url: null,
  updated_at: new Date().toISOString(),
};

export async function getSiteSettings(): Promise<SiteSettings> {
  'use cache';
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('pengaturan_situs')
      .select('*')
      .limit(1)
      .single();

    if (error || !data) return DEFAULT_SETTINGS;
    return data as SiteSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getPublishedProjects(limit?: number): Promise<Project[]> {
  'use cache';
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from('proyek')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as Project[];
  } catch {
    return [];
  }
}

export async function getPublishedJournal(limit?: number): Promise<JournalEntry[]> {
  'use cache';
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from('jurnal')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as JournalEntry[];
  } catch {
    return [];
  }
}
