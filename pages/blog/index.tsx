import React from 'react';
import Head from 'next/head';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import BlogList from '@/components/blog/BlogList';
import { getPublishedPosts } from '@/data/blog';
import {
  AppleSection,
  AppleTypography,
  AppleButton,
} from '@/components/apple';

export default function BlogIndex() {
  const posts = getPublishedPosts();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>Blog • Muhammad Fandu</title>
        <meta
          name="description"
          content="Essays and field notes on frontend engineering, design systems, TypeScript, and consulting by Muhammad Fandu."
        />
      </Head>

      <Navbar />

      <main className="flex-1">
        {/* Editorial Header */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-surface border-b border-hairline">
          <div className="container-apple">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-primary tracking-wide mb-3">
                Journal & Field Notes
              </p>
              <AppleTypography variant="h1" className="mb-5">
                Writing on Craft & Code
              </AppleTypography>
              <AppleTypography variant="lg" color="neutral">
                Practical essays on React architecture, TypeScript patterns, tokenized design systems, and navigating a career in software engineering.
              </AppleTypography>
            </div>
          </div>
        </section>

        {/* Filterable Articles */}
        <AppleSection background="primary" padding="md">
          <BlogList posts={posts} showFeatured={true} />
        </AppleSection>

        {/* Closing Obsidian CTA */}
        <AppleSection background="obsidian" padding="md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-primary-soft tracking-wide mb-2">
                Stay in Touch
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                Have a topic or engineering question?
              </h2>
              <p className="mt-3 text-base text-neutral-300 leading-relaxed">
                Reach out directly by email or browse the technical documentation notes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppleButton
                variant="dark-primary"
                size="lg"
                href="mailto:muhammad.p.widodo@gmail.com"
              >
                Send an Email
              </AppleButton>
              <AppleButton variant="dark-secondary" size="lg" href="/Docs">
                Browse Docs
              </AppleButton>
            </div>
          </div>
        </AppleSection>
      </main>

      <Footer />
    </div>
  );
}
