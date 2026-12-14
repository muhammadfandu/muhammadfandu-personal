import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import { Project, projects } from '@/data/portfolio';
import {
  AppleSection,
  AppleTypography,
  AppleButton,
} from '@/components/apple';
import { ArtworkFallback } from '@/components/apple/AppleCard';

interface PortfolioDetailProps {
  project: Project;
}

const categoryLabels: Record<Project['category'], string> = {
  web: 'Web Engineering',
  design: 'Design & Identity',
  consulting: 'Consulting',
};

const PortfolioDetail: React.FC<PortfolioDetailProps> = ({ project }) => {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas text-ink">
        Loading case study...
      </div>
    );
  }

  const formattedDate = project.date
    ? new Date(project.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
      })
    : '—';

  const hasValidExternalLiveUrl =
    project.liveUrl && project.liveUrl !== '#' && project.liveUrl !== `/portfolio/${project.id}`;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>{`${project.title} • Muhammad Fandu`}</title>
        <meta name="description" content={project.description} />
      </Head>

      <Navbar />

      <main className="flex-1">
        {/* Obsidian Case Study Hero */}
        <section className="bg-obsidian text-white pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="container-apple">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors mb-8"
            >
              ← Back to Portfolio
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-primary-soft mb-3">
                  <span>{categoryLabels[project.category]}</span>
                  {project.featured && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Featured Case Study</span>
                    </>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance mb-5">
                  {project.title}
                </h1>

                <p className="text-base md:text-lg text-neutral-300 leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {hasValidExternalLiveUrl && (
                    <AppleButton
                      variant="dark-primary"
                      size="md"
                      href={project.liveUrl}
                      target={project.liveUrl?.startsWith('http') ? '_blank' : undefined}
                    >
                      View Live Project
                    </AppleButton>
                  )}
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <AppleButton
                      variant="dark-secondary"
                      size="md"
                      href={project.githubUrl}
                      target="_blank"
                    >
                      View Repository ↗
                    </AppleButton>
                  )}
                  <AppleButton
                    variant="dark-secondary"
                    size="md"
                    href={`mailto:muhammad.p.widodo@gmail.com?subject=${encodeURIComponent(
                      `Question about ${project.title}`
                    )}`}
                  >
                    Discuss Similar Work
                  </AppleButton>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-apple-xl overflow-hidden border border-white/10 bg-obsidian-surface">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <ArtworkFallback title={project.title} accent={project.visualAccent} />
                  )}
                </div>
              </div>
            </div>

            {/* Metadata Strip */}
            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-xs text-neutral-400 mb-1">Role</p>
                <p className="text-sm font-medium text-white">{project.role || 'Lead Contributor'}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Client</p>
                <p className="text-sm font-medium text-white">{project.client || 'Independent'}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Completed</p>
                <p className="font-mono tabular-nums text-sm font-medium text-white">{formattedDate}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-400 mb-1">Discipline</p>
                <p className="text-sm font-medium text-white">{categoryLabels[project.category]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Features */}
        <AppleSection background="primary" padding="md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-primary tracking-wide mb-2">
                Overview
              </p>
              <AppleTypography variant="h2" className="mb-6">
                Architecture & Outcomes
              </AppleTypography>
              <p className="text-base md:text-lg text-ink-secondary leading-relaxed max-w-2xl">
                {project.longDescription || project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="mt-10 pt-8 border-t border-hairline">
                  <h3 className="text-lg font-semibold text-ink mb-5">
                    Key Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="p-4 rounded-apple bg-surface border border-hairline text-sm text-ink leading-relaxed flex items-start gap-3"
                      >
                        <svg
                          className="w-4 h-4 text-primary mt-0.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="p-7 rounded-apple-xl bg-surface border border-hairline">
                <p className="text-xs font-medium text-primary tracking-wide mb-2">
                  Stack & Tooling
                </p>
                <h3 className="text-xl font-semibold text-ink mb-5">
                  Technologies Applied
                </h3>
                <ul className="divide-y divide-hairline">
                  {project.technologies.map((tech, index) => (
                    <li
                      key={tech}
                      className="py-3 flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-ink">{tech}</span>
                      <span className="font-mono tabular-nums text-xs text-ink-muted">
                        0{index + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AppleSection>

        {/* Bottom CTA */}
        <AppleSection background="secondary" padding="md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-ink tracking-tight">
                Have a similar challenge in mind?
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                I&apos;d be glad to share architectural insights or collaborate on your build.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppleButton variant="primary" size="md" href="mailto:muhammad.p.widodo@gmail.com">
                Start a Discussion
              </AppleButton>
              <AppleButton variant="secondary" size="md" href="/portfolio">
                All Projects
              </AppleButton>
            </div>
          </div>
        </AppleSection>
      </main>

      <Footer />
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = projects.map((project) => ({
    params: { id: project.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const project = projects.find((p) => p.id === params?.id);

  if (!project) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      project,
    },
  };
};

export default PortfolioDetail;