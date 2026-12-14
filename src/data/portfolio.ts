import { StaticImageData } from 'next/image';
import projectAnalyticsUi from '@/assets/images/project_analytics_ui_1797225342194.jpg';
import projectDesignSystem from '@/assets/images/project_design_system_1797225342958.jpg';
import projectEcommerceUi from '@/assets/images/project_ecommerce_ui_1797225342706.jpg';
import projectWebCraft from '@/assets/images/project_web_craft_1797225343112.jpg';
import projectRouteViewMap from '@/assets/images/project_routeview_map_1797228986192.jpg';
import projectRouteInsight from '@/assets/images/project_route_insight_1797228985813.jpg';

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
    image: projectRouteViewMap,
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
    image: projectRouteInsight,
    visualAccent: 'teal',
    technologies: ['React', 'TypeScript', 'Interactive Mapping', 'GPX Parser', 'Tailwind CSS'],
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
    id: 'design-system',
    title: 'Design System & Component Library',
    category: 'design',
    description:
      'Created a comprehensive design system with reusable components, ensuring consistency across multiple products.',
    longDescription:
      'Architected and built a complete design system from scratch, including Figma libraries, React components, documentation, and automated testing. Streamlined development and design processes across 5 products.',
    image: projectDesignSystem,
    visualAccent: 'slate',
    technologies: ['Figma', 'React', 'Storybook', 'TypeScript'],
    features: [
      'Complete Figma design library',
      'Reusable React component library',
      'Comprehensive documentation',
      'Automated visual regression testing',
      'Token-based theming system',
      'Accessibility compliance (WCAG 2.1)',
    ],
    githubUrl: 'https://github.com/muhammadfandu',
    featured: true,
    featuredOrder: 3,
    date: '2024-02-20',
    role: 'Design Systems Engineer',
    client: 'Design Studio Pro',
  },
  {
    id: 'angular-dashboard',
    title: 'Modern Analytics Dashboard',
    category: 'web',
    description:
      'A comprehensive analytics dashboard built with Angular and modern web technologies for real-time data visualization.',
    longDescription:
      'Built a comprehensive analytics dashboard for enterprise clients, featuring real-time data streaming, interactive charts with D3.js, and role-based access control. Implemented responsive design patterns ensuring seamless experience across devices.',
    image: projectAnalyticsUi,
    visualAccent: 'teal',
    technologies: ['Angular', 'TypeScript', 'D3.js', 'RxJS', 'Material UI'],
    features: [
      'Real-time data streaming with WebSockets',
      'Interactive data visualizations with D3.js',
      'Role-based access control system',
      'Responsive design for all devices',
      'Export functionality for reports',
      'Custom dashboard builder',
    ],
    liveUrl: '/portfolio/angular-dashboard',
    githubUrl: 'https://github.com/muhammadfandu',
    date: '2024-01-15',
    role: 'Frontend Lead',
    client: 'TechCorp Solutions',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website Redesign',
    category: 'web',
    description:
      'Modernized portfolio website with crisp Apple-inspired editorial aesthetics, Bento showcases, and responsive craft.',
    longDescription:
      'Redesigned and developed a modern personal portfolio website with purposeful typography, clean light and dark contrast, and accessible interaction patterns. Engineered with Next.js, TypeScript, and Tailwind CSS.',
    image: projectWebCraft,
    visualAccent: 'teal',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Nextra'],
    features: [
      'Editorial split hero & Bento showcase grid',
      'Accessible keyboard and screen-reader support',
      'Optimized performance and fast page transitions',
      'Responsive layout from mobile to 1440px desktop',
      'Integrated technical blog and documentation',
      'Clean WCAG 2.1 AA color contrast',
    ],
    liveUrl: '/',
    githubUrl: 'https://github.com/muhammadfandu/portfolio',
    date: '2024-03-28',
    role: 'Frontend Developer',
    client: 'Personal Project',
  },
  {
    id: 'react-ecommerce',
    title: 'Modern E-Commerce Platform',
    category: 'web',
    description:
      'Full-stack e-commerce solution with modern React, optimized performance, and exceptional user experience.',
    longDescription:
      'Developed a full-featured e-commerce platform with React, Redux, and Node.js. Implemented advanced search, user reviews, payment integration with Stripe, and admin dashboard. Achieved 99.5% uptime and 40% conversion improvement.',
    image: projectEcommerceUi,
    visualAccent: 'amber',
    technologies: ['React', 'Redux', 'Node.js', 'Stripe', 'PostgreSQL'],
    features: [
      'Complete product catalog with filtering',
      'Secure payment processing with Stripe',
      'User authentication and profiles',
      'Shopping cart and wishlist',
      'Admin dashboard for inventory',
      'Order tracking system',
    ],
    liveUrl: '/portfolio/react-ecommerce',
    githubUrl: 'https://github.com/muhammadfandu',
    date: '2023-11-08',
    role: 'Fullstack Developer',
    client: 'ShopTrend Inc.',
  },
  {
    id: 'brand-design',
    title: 'Premium Brand Identity Design',
    category: 'design',
    description:
      'Complete brand identity design including logo, color palette, typography, and marketing materials.',
    longDescription:
      'Crafted comprehensive brand identity for a luxury skincare brand, including logo design, color psychology research, typography selection, packaging design, and digital asset creation. Resulted in 150% brand recognition increase.',
    visualAccent: 'slate',
    technologies: ['Affinity Designer', 'Adobe Illustrator', 'Figma'],
    features: [
      'Logo design and variations',
      'Color psychology research',
      'Typography system design',
      'Packaging design',
      'Brand guidelines documentation',
      'Marketing materials',
    ],
    date: '2023-09-12',
    role: 'Brand & Visual Designer',
    client: 'Luxury Skin Co.',
  },
  {
    id: 'tech-workshop',
    title: 'Web Development Workshop',
    category: 'consulting',
    description:
      'Conducted comprehensive web development training for beginners transitioning to advanced techniques.',
    longDescription:
      'Designed and delivered a comprehensive 3-month web development bootcamp covering HTML/CSS fundamentals, JavaScript mastery, React applications, and deployment strategies. 95% of participants landed developer roles within 6 months.',
    visualAccent: 'teal',
    technologies: ['HTML/CSS', 'JavaScript', 'React', 'Node.js'],
    features: [
      'Structured 3-month curriculum',
      'Hands-on project-based learning',
      'Mentorship and code reviews',
      'Career preparation and resume building',
      '95% job placement rate',
      'Ongoing alumni support',
    ],
    date: '2024-01-10',
    role: 'Lead Instructor',
    client: 'CodeAcademy Institute',
  },
  {
    id: 'sketch-plugin',
    title: 'Sketch Plugin for Designers',
    category: 'web',
    description:
      'Built a custom Sketch plugin to automate design workflows and improve team productivity.',
    longDescription:
      'Developed a sophisticated Sketch plugin for automating repetitive design tasks, including asset export, layer organization, and style synchronization. Reduced design team manual work by 60% monthly.',
    visualAccent: 'amber',
    technologies: ['JavaScript', 'Sketch API', 'React', 'Node.js'],
    features: [
      'Automated asset export',
      'Layer organization tools',
      'Style synchronization',
      'Batch processing capabilities',
      'Custom UI for plugin settings',
      '60% reduction in manual work',
    ],
    githubUrl: 'https://github.com/muhammadfandu',
    date: '2023-12-05',
    role: 'Plugin Engineer',
    client: 'DesignFlow Agency',
  },
  {
    id: 'consulting-guide',
    title: 'Career Consulting Program',
    category: 'consulting',
    description:
      'Comprehensive career guidance program helping developers navigate their professional journey.',
    longDescription:
      'Created a structured 2-month career consulting program including resume optimization, interview prep, portfolio reviews, salary negotiation, and long-term career roadmap. Helped 50+ developers secure better positions.',
    visualAccent: 'slate',
    technologies: ['Career Development', 'Technical Interview Prep', 'Portfolio Review'],
    features: [
      'Resume optimization service',
      'Technical interview preparation',
      'Portfolio review and feedback',
      'Salary negotiation coaching',
      'Long-term career roadmap planning',
      '50+ successful placements',
    ],
    date: '2024-02-15',
    role: 'Career Advisor',
    client: 'Developers Community',
  },
];

export const categories = [
  { id: 'all', name: 'All Projects', count: projects.length },
  { id: 'web', name: 'Web Development', count: projects.filter((p) => p.category === 'web').length },
  { id: 'design', name: 'Graphic Design', count: projects.filter((p) => p.category === 'design').length },
  { id: 'consulting', name: 'Consulting', count: projects.filter((p) => p.category === 'consulting').length },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
