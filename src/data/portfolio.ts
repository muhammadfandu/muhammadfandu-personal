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
    image: '/assets/aistudio/Screenshot_2026-12-16_at_10.18.05_59b89a41.png',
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
  {
    id: 'pacecard-studio',
    title: 'Pacecard Studio — Yearly & Monthly Strava Wrapped',
    category: 'web',
    description:
      'Yearly and monthly Strava Wrapped visualizer with custom themes, activity heatmaps, and social media export cards for running and cycling.',
    longDescription:
      'Built Pacecard Studio as a privacy-first Strava Wrapped web studio that transforms an exported Strava activities.csv into yearly and monthly athletic summaries. Features five distinct card templates—including Editorial Poster, Story Overlay HUD, Horizon Ribbon, Swiss Bento Grid, and Race Bib Ticket—with solid or see-through photo overlay modes and instant PNG export.',
    image: '/assets/aistudio/Screenshot_2026-12-16_at_10.15.49_e4f7ab71.png',
    visualAccent: 'teal',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Strava CSV Analytics', 'PNG Card Export'],
    features: [
      'Yearly and single-month Strava Wrapped summaries',
      'Running, cycling, and all-sports filtering in km or mi',
      '5 card styles including Story Overlay HUD & Swiss Bento Grid',
      'Solid card and see-through photo overlay backgrounds',
      'Annual activity consistency heatmap & monthly rhythm charts',
      'Private client-side CSV parsing with instant card export',
    ],
    liveUrl: 'https://pacecard.ai.studio',
    featured: true,
    featuredOrder: 3,
    date: '2026-12-01',
    role: 'Creator & Product Engineer',
    client: 'Pacecard Studio',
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
