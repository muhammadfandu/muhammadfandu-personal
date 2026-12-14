import { StaticImageData } from 'next/image';

export interface Project {
  id: string;
  title: string;
  category: 'web' | 'design' | 'consulting';
  description: string;
  longDescription?: string;
  image?: string | StaticImageData;
  images?: (string | StaticImageData)[];
  visualAccent?: 'teal' | 'slate' | 'amber';
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  features?: string[];
  featured?: boolean;
  featuredOrder?: number;
  date?: string;
  role?: string;
  client?: string;
}

export const projects: Project[] = [
  {
    id: 'routeview',
    title: 'RouteView — GPX Route Review & Terrain Analytics',
    category: 'web',
    description:
      'Inspect .gpx running, trail running, and cycling routes with interactive Google Maps satellite view, elevation profiles, gradient distribution, segment splits, pace estimates, and live weather forecasts.',
    longDescription:
      'Built RouteView as a dedicated GPX route review and terrain analytics web application for runners, trail athletes, and cyclists. Drop any .gpx track to inspect the path on interactive Google Maps satellite terrain alongside synchronized elevation profiles, gradient distribution breakdowns, segment splits, pace estimates, and live weather forecasts.',
    image: '/assets/aistudio/Screenshot_2026-12-14_at_13.30.42_72b78dd7.png',
    visualAccent: 'teal',
    technologies: ['React', 'TypeScript', 'Google Maps Platform', 'Tailwind CSS', 'GPX Analytics'],
    features: [
      'Interactive Google Maps satellite & terrain view',
      'Synchronized elevation profile & gradient distribution',
      'Automated segment splits and pace estimates',
      'Live route weather forecast integration',
      'Instant client-side .gpx file inspection',
      'Responsive light and dark reading modes',
    ],
    liveUrl: 'https://routeview.ai.studio',
    featured: true,
    featuredOrder: 1,
    date: '2026-12-01',
    role: 'Creator & Frontend Engineer',
    client: 'RouteView',
  },
  {
    id: 'route-insight',
    title: 'Route Insight | Route Studio',
    category: 'web',
    description:
      'Drop a GPX file and instantly see the route on a map with its elevation profile, distance, elevation gain and loss for trail runners, hikers, and cyclists.',
    longDescription:
      'Designed and launched Route Insight (Route Studio), a fast GPX route exploration web app built for trail runners, hikers, and cyclists. Dropping a GPX file immediately renders the full route map, key distance and elevation gain/loss metrics, and an interactive elevation profile.',
    image: '/assets/aistudio/Screenshot_2026-12-14_at_13.31.13_5f921257.png',
    visualAccent: 'teal',
    technologies: ['React', 'TypeScript', 'Mapbox', 'GPX Parser', 'Tailwind CSS'],
    features: [
      'Instant drag-and-drop GPX file rendering',
      'Interactive map route inspection',
      'Distance, elevation gain, and loss breakdown',
      'Interactive elevation profile curve',
      'Tailored for trail runners, hikers, and cyclists',
      'Adaptive light and dark interface',
    ],
    liveUrl: 'https://routeinsight.lovable.app',
    featured: true,
    featuredOrder: 2,
    date: '2026-12-01',
    role: 'Creator & Product Engineer',
    client: 'Route Studio',
  },
];

export const categories = [
  { id: 'all', name: 'All Projects', count: projects.length },
  { id: 'web', name: 'Web Development', count: projects.filter((p) => p.category === 'web').length },
  { id: 'design', name: 'Graphic Design', count: projects.filter((p) => p.category === 'design').length },
  { id: 'consulting', name: 'Consulting', count: projects.filter((p) => p.category === 'consulting').length },
].filter((c) => c.id === 'all' || c.count > 0);

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
