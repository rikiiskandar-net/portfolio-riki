'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return supabase;
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

const projectSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  summary: z.string().trim().min(5),
  category: z.enum(['project', 'experiment']),
  tech_stack: z.string().optional(),
  live_url: z.string().trim().optional(),
  repo_url: z.string().trim().optional(),
  status: z.enum(['draft', 'published']),
});

export async function createProjectAction(formData: FormData) {
  const supabase = await requireAuth();
  const parsed = projectSchema.parse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    summary: formData.get('summary'),
    category: formData.get('category'),
    tech_stack: formData.get('tech_stack') || undefined,
    live_url: formData.get('live_url') || undefined,
    repo_url: formData.get('repo_url') || undefined,
    status: formData.get('status'),
  });

  const techArray = parsed.tech_stack
    ? parsed.tech_stack.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  await supabase.from('proyek').insert({
    title: parsed.title,
    slug: parsed.slug,
    summary: parsed.summary,
    category: parsed.category,
    tech_stack: techArray,
    live_url: parsed.live_url || null,
    repo_url: parsed.repo_url || null,
    status: parsed.status,
  });

  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath('/admin/projects');
}

export async function deleteProjectAction(id: string) {
  const supabase = await requireAuth();
  await supabase.from('proyek').delete().eq('id', id);
  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath('/admin/projects');
}

const journalSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  excerpt: z.string().trim().min(5),
  content: z.string().trim().min(10),
  tags: z.string().optional(),
  reading_time_minutes: z.coerce.number().int().min(1).max(120),
  status: z.enum(['draft', 'published']),
});

export async function createJournalAction(formData: FormData) {
  const supabase = await requireAuth();
  const parsed = journalSchema.parse({
    title: formData.get('title'),
    slug: formData.get('slug'),
    excerpt: formData.get('excerpt'),
    content: formData.get('content'),
    tags: formData.get('tags') || undefined,
    reading_time_minutes: formData.get('reading_time_minutes') ?? 3,
    status: formData.get('status'),
  });

  const tagsArray = parsed.tags
    ? parsed.tags.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  await supabase.from('jurnal').insert({
    title: parsed.title,
    slug: parsed.slug,
    excerpt: parsed.excerpt,
    content: parsed.content,
    tags: tagsArray,
    reading_time_minutes: parsed.reading_time_minutes,
    status: parsed.status,
    published_at: parsed.status === 'published' ? new Date().toISOString() : null,
  });

  revalidatePath('/');
  revalidatePath('/journal');
  revalidatePath('/admin/journal');
}

export async function deleteJournalAction(id: string) {
  const supabase = await requireAuth();
  await supabase.from('jurnal').delete().eq('id', id);
  revalidatePath('/');
  revalidatePath('/journal');
  revalidatePath('/admin/journal');
}

const settingsSchema = z.object({
  id: z.string().uuid(),
  owner_name: z.string().trim().min(2),
  headline: z.string().trim().min(2),
  bio: z.string().trim().min(5),
  location: z.string().trim().optional(),
  email: z.string().trim().email(),
  github_url: z.string().trim().optional(),
  seo_title: z.string().trim().min(2),
  seo_description: z.string().trim().min(5),
});

export async function updateSettingsAction(formData: FormData) {
  const supabase = await requireAuth();
  const parsed = settingsSchema.parse({
    id: formData.get('id'),
    owner_name: formData.get('owner_name'),
    headline: formData.get('headline'),
    bio: formData.get('bio'),
    location: formData.get('location') || undefined,
    email: formData.get('email'),
    github_url: formData.get('github_url') || undefined,
    seo_title: formData.get('seo_title'),
    seo_description: formData.get('seo_description'),
  });

  await supabase
    .from('pengaturan_situs')
    .update({
      owner_name: parsed.owner_name,
      headline: parsed.headline,
      bio: parsed.bio,
      location: parsed.location || null,
      email: parsed.email,
      github_url: parsed.github_url || null,
      seo_title: parsed.seo_title,
      seo_description: parsed.seo_description,
      updated_at: new Date().toISOString(),
    })
    .eq('id', parsed.id);

  revalidatePath('/');
  revalidatePath('/contact');
  revalidatePath('/admin/settings');
}
