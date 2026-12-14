import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import {
  AppleHero,
  AppleSection,
  AppleButton,
  AppleTypography,
} from '@/components/apple';
import Navbar from './layout/navbar';
import Footer from './layout/footer';
import { featuredProjects } from '@/data/portfolio';
import { getFeaturedPosts } from '@/data/blog';
import heroArtisanStudio from '@/assets/images/hero_artisan_studio_1797225342517.jpg';

interface ServiceDetail {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  engagement: string;
}

const SERVICES: ServiceDetail[] = [
  {
    id: 'web',
    index: '01',
    title: 'Web Development',
    summary:
      'Production-grade web applications engineered with React, Next.js, Angular, and TypeScript—focused on speed, accessibility, and maintainable architecture.',
    deliverables: [
      'Responsive, accessible UI architecture (WCAG AA)',
      'State management, API integration, and real-time views',
      'Performance optimization and Core Web Vitals tuning',
      'Automated testing and clean CI-ready codebases',
    ],
    tools: ['TypeScript', 'React', 'Next.js', 'Angular', 'Tailwind CSS'],
    engagement: 'End-to-end product builds or embedded senior frontend engineering',
  },
  {
    id: 'design',
    index: '02',
    title: 'Design Systems & UI Craft',
    summary:
      'Cohesive component libraries, typography scales, and brand-aligned interfaces crafted in Figma and translated cleanly into reusable code tokens.',
    deliverables: [
      'Tokenized color, spacing, and typography foundations',
      'Reusable Figma libraries paired with Storybook components',
      'Interactive prototypes and micro-interaction specs',
      'Visual identity and editorial layout direction',
    ],
    tools: ['Figma', 'Affinity Designer', 'Storybook', 'Design Tokens'],
    engagement: 'System architecture sprints or full product UI overhauls',
  },
  {
    id: 'consulting',
    index: '03',
    title: 'Technical & Career Consulting',
    summary:
      'Hands-on architectural reviews, engineering team workshops, and structured mentorship for frontend developers and growing product teams.',
    deliverables: [
      'Frontend codebase audits and modernization roadmaps',
      'Custom workshops on React, Angular, and UI engineering',
      'Portfolio, technical interview, and career progression coaching',
      'Design-to-engineering workflow alignment',
    ],
    tools: ['Architecture Audits', 'Team Workshops', '1-on-1 Mentorship'],
    engagement: 'Advisory retainers, team workshops, or structured mentorship',
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState<ServiceDetail | null>(null);
  const recentArticles = getFeaturedPosts().slice(0, 2);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const primaryProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1, 3);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>Muhammad Fandu • Frontend Web Artisan</title>
        <meta
          name="description"
          content="Frontend Web Artisan specializing in modern web development, design systems, and technical consulting."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="flex-1">
        {/* Editorial Split Hero (Dark Obsidian Anchor) */}
        <AppleHero
          kicker="Frontend Web Artisan · Southeast Asia"
          title="Crafting calm, resilient interfaces with code."
          subtitle="I am Muhammad Fandu—a frontend engineer and visual designer building fast web applications, scalable design systems, and thoughtful digital experiences."
          image={heroArtisanStudio}
          imageAlt="Minimalist frontend engineering workstation with anodized laptop and subtle emerald studio light"
          metrics={[
            { value: '8+', label: 'Years Crafting Frontend' },
            { value: '25+', label: 'Shipped Products & Systems' },
            { value: '03', label: 'Core Practice Disciplines' },
            { value: '95+', label: 'Lighthouse Craft Standard' },
          ]}
        >
          <div className="flex flex-wrap items-center gap-3">
            <AppleButton variant="primary" size="lg" href="/portfolio">
              View Selected Work
            </AppleButton>
            <AppleButton
              variant="secondary"
              size="lg"
              href="mailto:muhammad.p.widodo@gmail.com"
            >
              Contact Me
            </AppleButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-ink-muted">
            <a
              href="https://www.linkedin.com/in/muhammad-widodo/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-apple"
            >
              LinkedIn ↗
            </a>
            <span aria-hidden="true" className="text-hairline">
              ·
            </span>
            <a
              href="https://medium.com/@muhammadfandu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-apple"
            >
              Medium ↗
            </a>
            <span aria-hidden="true" className="text-hairline">
              ·
            </span>
            <a
              href="https://www.instagram.com/muhammadfandu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-apple"
            >
              Instagram ↗
            </a>
          </div>
        </AppleHero>

        {/* Selected Works — Bento Showcase Grid */}
        <AppleSection background="primary" padding="lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-primary tracking-wide mb-2">
                Selected Works
              </p>
              <AppleTypography variant="h2" className="max-w-xl">
                Built for clarity, speed, and longevity.
              </AppleTypography>
            </div>
            <Link
              href="/portfolio"
              className="text-sm font-medium text-primary hover:text-primary-hover transition-colors duration-apple whitespace-nowrap shrink-0"
            >
              Explore all projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary 2x2 Bento Feature Card */}
            {primaryProject && (
              <Link
                href={`/portfolio/${primaryProject.id}`}
                className="lg:col-span-7 group flex flex-col rounded-apple-xl overflow-hidden bg-surface-elevated border border-hairline transition-all duration-apple ease-apple hover:shadow-apple-lg"
              >
                <div className="relative aspect-[16/10] lg:aspect-[16/11] overflow-hidden bg-surface">
                  {primaryProject.image && (
                    <Image
                      src={primaryProject.image}
                      alt={primaryProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-apple-slow ease-apple group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <div className="p-7 md:p-8 flex flex-col flex-1 justify-between bg-surface-elevated border-t border-hairline">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-ink-muted mb-2.5">
                      <span className="font-medium text-primary">Featured Case Study</span>
                      <span aria-hidden="true">·</span>
                      <span>{primaryProject.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {primaryProject.date?.slice(0, 4)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-ink tracking-tight mb-3 group-hover:text-primary transition-colors duration-apple">
                      {primaryProject.title}
                    </h3>
                    <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                      {primaryProject.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-4">
                    <span className="text-xs text-ink-muted truncate">
                      {primaryProject.technologies.slice(0, 4).join(' · ')}
                    </span>
                    <span className="text-xs font-semibold text-primary whitespace-nowrap shrink-0">
                      Read case study →
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Companion Bento Stack */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.id}`}
                  className="group flex-1 flex flex-col sm:flex-row lg:flex-col rounded-apple-xl overflow-hidden bg-surface-elevated border border-hairline transition-all duration-apple ease-apple hover:shadow-apple-lg"
                >
                  <div className="relative aspect-[16/9] sm:w-48 sm:aspect-auto lg:w-full lg:aspect-[16/8] overflow-hidden bg-surface shrink-0">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-apple-slow ease-apple group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-ink-muted mb-2">
                        <span className="font-medium text-primary capitalize">
                          {project.category === 'web' ? 'Web Engineering' : 'Design System'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {project.date?.slice(0, 4)}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-ink tracking-tight mb-1.5 group-hover:text-primary transition-colors duration-apple">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-4 text-xs font-medium text-primary">
                      View case study →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </AppleSection>

        {/* Capabilities / Services Section */}
        <AppleSection background="secondary" padding="lg">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-primary tracking-wide mb-2">
              Capabilities
            </p>
            <AppleTypography variant="h2" className="mb-4">
              How I partner with product teams.
            </AppleTypography>
            <AppleTypography variant="lg" color="neutral">
              Select a discipline below to inspect deliverables, tooling, and engagement scope.
            </AppleTypography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between p-7 rounded-apple-lg bg-surface-elevated border border-hairline transition-all duration-apple ease-apple hover:shadow-apple-lg"
              >
                <div>
                  <span className="font-mono tabular-nums text-xs font-medium text-primary">
                    {service.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-xs text-ink-secondary">
                    {service.tools.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-hairline">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover transition-colors duration-apple"
                  >
                    Explore scope
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </AppleSection>

        {/* About & Editorial Writing Split */}
        <AppleSection background="primary" padding="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-square max-w-md mx-auto lg:mx-0 rounded-apple-xl overflow-hidden bg-surface border border-hairline shadow-apple">
                <Image
                  src="/profile.png"
                  alt="Muhammad Fandu portrait"
                  width={1270}
                  height={1272}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-primary tracking-wide mb-2">
                About & Craft
              </p>
              <AppleTypography variant="h2" className="mb-6">
                Precision engineering meets quiet visual taste.
              </AppleTypography>
              <div className="space-y-4 max-w-2xl">
                <AppleTypography variant="base" color="neutral">
                  Based in Southeast Asia, I call myself a Frontend Web Artisan because software interfaces deserve the same care as physical industrial design—clear hierarchy, dependable speed, and tactile responsiveness.
                </AppleTypography>
                <AppleTypography variant="base" color="neutral">
                  Whether architecting enterprise Angular and React frontends, codifying design systems in Figma and TypeScript, or mentoring engineers, I focus on clarity that endures.
                </AppleTypography>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <AppleButton variant="primary" size="md" href="/blog">
                  Read the Journal
                </AppleButton>
                <AppleButton variant="secondary" size="md" href="/Docs/getting-started">
                  View Documentation
                </AppleButton>
              </div>

              {/* Recent Journal Preview */}
              {recentArticles.length > 0 && (
                <div className="mt-10 pt-8 border-t border-hairline">
                  <p className="text-xs font-medium text-ink-muted mb-4">
                    Recent Writing
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {recentArticles.map((post) => (
                      <Link
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        className="group block"
                      >
                        <p className="text-xs text-ink-muted font-mono tabular-nums mb-1">
                          {post.category} · {post.readTime}
                        </p>
                        <p className="text-sm font-semibold text-ink group-hover:text-primary transition-colors duration-apple line-clamp-2">
                          {post.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </AppleSection>

        {/* Closing CTA Band */}
        <AppleSection background="secondary" padding="md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary tracking-wide mb-2">
                Available for Select Collaborations
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink text-balance">
                Ready to craft something enduring?
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                Let&apos;s discuss your upcoming web application, design system, or team workshop.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppleButton
                variant="primary"
                size="lg"
                href="mailto:muhammad.p.widodo@gmail.com"
              >
                Start a Conversation
              </AppleButton>
              <AppleButton variant="secondary" size="lg" href="/portfolio">
                View Portfolio
              </AppleButton>
            </div>
          </div>
        </AppleSection>
      </main>

      {/* Interactive Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-lg rounded-apple-xl bg-surface-elevated border border-hairline shadow-apple-xl p-7 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono tabular-nums text-xs font-medium text-primary">
                  {activeService.index} · Discipline Overview
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-1.5 text-2xl font-bold text-ink tracking-tight"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface transition-colors duration-apple"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="mt-4 text-sm text-ink-muted leading-relaxed">
              {activeService.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-hairline">
              <h4 className="text-xs font-semibold tracking-wide uppercase text-ink-secondary mb-3">
                Key Deliverables
              </h4>
              <ul className="space-y-2.5 text-sm text-ink">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-hairline">
              <p className="text-xs text-ink-muted">
                <span className="font-medium text-ink">Engagement:</span> {activeService.engagement}
              </p>
              <p className="mt-1.5 text-xs text-ink-muted">
                <span className="font-medium text-ink">Core Stack:</span> {activeService.tools.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <AppleButton
                variant="secondary"
                size="sm"
                onClick={() => setActiveService(null)}
              >
                Close
              </AppleButton>
              <AppleButton
                variant="primary"
                size="sm"
                href={`mailto:muhammad.p.widodo@gmail.com?subject=${encodeURIComponent(
                  `Inquiry: ${activeService.title}`
                )}`}
              >
                Inquire via Email
              </AppleButton>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
