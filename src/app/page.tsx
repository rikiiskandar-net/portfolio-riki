import { getPublishedProjects, getSiteSettings } from '@/lib/data/portfolio';
import { PortfolioV1Client } from '@/components/portfolio/PortfolioV1Client';
import '@/styles/v1/tokens.css';
import '@/styles/v1/base.css';
import '@/styles/v1/components.css';

export default async function HomePage() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(6),
  ]);

  return <PortfolioV1Client settings={settings} projects={projects} />;
}
