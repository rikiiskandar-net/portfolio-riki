import { createClient } from '@/lib/supabase/server';
import { getSiteSettings } from '@/lib/data/portfolio';
import { AdminShell } from '@/components/admin/AdminShell';

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [supabase, settings] = await Promise.all([
    createClient(),
    getSiteSettings(),
  ]);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const s = settings as typeof settings & { hero_image_url?: string | null };

  return (
    <AdminShell
      adminName={settings.owner_name}
      adminEmail={user?.email ?? 'admin@rikiiskandar.my.id'}
      avatarUrl={s.hero_image_url}
    >
      {children}
    </AdminShell>
  );
}
