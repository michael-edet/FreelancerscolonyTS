import { PageRouteDefinition, RouteId } from '../types';

export const PAGE_ROUTES: PageRouteDefinition[] = [
  {
    id: 'home',
    path: '/',
    legacyPaths: ['/index.html', '/html/index.html'],
    label: 'Home',
    folder: 'src/pages/HomePage.tsx',
    summary: 'Overview of Freelancer\'s Colony, core tracks, and Michael Edet\'s platform.',
  },
  {
    id: 'resources',
    path: '/resources',
    legacyPaths: ['/html/resources.html', '/resources.html'],
    label: 'Resources',
    folder: 'src/pages/ResourcesPage.tsx',
    summary: 'Curated eBooks library, client templates, and daily workflow tools.',
  },
  {
    id: 'store',
    path: '/store',
    legacyPaths: ['/html/digital-product-store.html', '/store.html'],
    label: 'Store',
    folder: 'src/pages/StorePage.tsx',
    summary: 'Digital starter kits, developer bundles, and UI/UX resource packs.',
  },
  {
    id: 'education',
    path: '/education',
    legacyPaths: ['/html/education-hubb.html', '/html/education-hub.html', '/education.html'],
    label: 'Education Hub',
    folder: 'src/pages/EducationHubPage.tsx',
    summary: 'Structured courses, video tutorials, and live monthly workshops.',
  },
  {
    id: 'content',
    path: '/content',
    legacyPaths: ['/html/content-creationn.html', '/html/content-creation.html', '/content.html'],
    label: 'Content Creation',
    folder: 'src/pages/ContentCreationPage.tsx',
    summary: 'Editorial blog articles, video briefings, and podcast episodes.',
  },
  {
    id: 'services',
    path: '/services',
    legacyPaths: ['/html/services.html', '/services.html'],
    label: 'Extra Services',
    folder: 'src/pages/ServicesPage.tsx',
    summary: 'Music promotion, targeted advertising campaigns, and artist growth plans.',
  },
  {
    id: 'news',
    path: '/news',
    legacyPaths: ['/html/news.html', '/news.html'],
    label: 'News & Updates',
    folder: 'src/pages/NewsPage.tsx',
    summary: 'Platform releases, curriculum announcements, and community meetups.',
  },
  {
    id: 'community',
    path: '/community',
    legacyPaths: ['/html/community.html', '/community.html'],
    label: 'Community',
    folder: 'src/pages/CommunityPage.tsx',
    summary: 'Discussion forums, Q&A sessions, vetted job board, and masterminds.',
  },
  {
    id: 'about',
    path: '/about',
    legacyPaths: ['/html/about.html', '/about.html'],
    label: 'About',
    folder: 'src/pages/AboutPage.tsx',
    summary: 'Michael Edet\'s background, specializations, and studio practice in Uyo, Nigeria.',
  },
  {
    id: 'contact',
    path: '/contact',
    legacyPaths: ['/email.html', '/html/email.html', '/html/contact.html', '/contact.html'],
    label: 'Contact & Email',
    folder: 'src/pages/ContactPage.tsx',
    summary: 'Direct email inquiry composer, project booking, and Uyo office details.',
  },
  {
    id: 'support',
    path: '/support',
    legacyPaths: ['/html/support.html', '/html/faq.html', '/support.html'],
    label: 'Support & Legal',
    folder: 'src/pages/SupportPage.tsx',
    summary: 'FAQs, help center guides, privacy policy, and terms of service.',
  },
];

// Top Bar Contract: 5 concise single-line links in Zone 2
export const TOP_NAV_ITEMS: { id: RouteId; label: string; path: string }[] = [
  { id: 'resources', label: 'Resources', path: '/resources' },
  { id: 'store', label: 'Store', path: '/store' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'content', label: 'Content', path: '/content' },
  { id: 'community', label: 'Community', path: '/community' },
];

export function resolveRouteFromPath(rawPath: string): { routeId: RouteId; hash: string } {
  const [pathnamePart, hashPart = ''] = rawPath.split('#');
  const normalized = (pathnamePart || '/').toLowerCase().replace(/\/+$/, '') || '/';

  for (const def of PAGE_ROUTES) {
    if (def.path === normalized || def.legacyPaths.includes(normalized)) {
      return { routeId: def.id, hash: hashPart };
    }
  }

  return { routeId: 'home', hash: hashPart };
}

export function getRoutePath(id: RouteId): string {
  return PAGE_ROUTES.find((r) => r.id === id)?.path ?? '/';
}
