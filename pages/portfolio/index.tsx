import React from 'react';
import Head from 'next/head';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import { projects } from '@/data/portfolio';
import {
  AppleSection,
  AppleTypography,
  AppleButton,
} from '@/components/apple';

export default function PortfolioIndex() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>Portfolio • Muhammad Fandu</title>
        <meta
          name="description"
          content="Explore web engineering, design systems, and technical consulting projects by Muhammad Fandu."
        />
      </Head>

      <Navbar />

      <main className="flex-1">
        {/* Editorial Page Header */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-surface border-b border-hairline">
          <div className="container-apple">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-primary tracking-wide mb-3">
                Archive & Case Studies
              </p>
              <AppleTypography variant="h1" className="mb-5">
                Selected Works
              </AppleTypography>
              <AppleTypography variant="lg" color="neutral">
                A curated collection of frontend applications, tokenized design systems, and consulting engagements shaped by clarity, speed, and craftsmanship.
              </AppleTypography>
            </div>
          </div>
        </section>

        {/* Filterable Project Showcase */}
        <AppleSection background="primary" padding="md">
          <PortfolioGrid projects={projects} showFilters={true} />
        </AppleSection>

        {/* Closing Collaboration CTA */}
        <AppleSection background="obsidian" padding="md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary-soft tracking-wide mb-2">
                Next Engagement
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                Interested in collaborating on a product?
              </h2>
              <p className="mt-3 text-base text-neutral-300 leading-relaxed">
                Let&apos;s discuss how we can design and engineer your next interface together.
              </p>
            </div>
            <div className="shrink-0">
              <AppleButton
                variant="dark-primary"
                size="lg"
                href="mailto:muhammad.p.widodo@gmail.com"
              >
                Start a Project
              </AppleButton>
            </div>
          </div>
        </AppleSection>
      </main>

      <Footer />
    </div>
  );
}
