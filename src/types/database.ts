export type PublishStatus = 'draft' | 'published';

export type ProjectCategory = 'project' | 'experiment';

export interface SiteSettings {
  id: string;
  owner_name: string;
  headline: string;
  bio: string;
  location: string | null;
  email: string;
  github_url: string | null;
  linkedin_url: string | null;
  x_url: string | null;
  accent_color: string;
  theme_mode: 'dark' | 'light' | 'system';
  seo_title: string;
  seo_description: string;
  og_image_url: string | null;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string | null;
  category: ProjectCategory;
  tech_stack: string[];
  live_url: string | null;
  repo_url: string | null;
  cover_image_url: string | null;
  featured: boolean;
  sort_order: number;
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  tags: string[];
  reading_time_minutes: number;
  status: PublishStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string | null;
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  path: string;
  referrer: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
