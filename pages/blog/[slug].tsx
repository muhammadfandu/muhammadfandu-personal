import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import { BlogPost, blogPosts } from '@/data/blog';
import {
  AppleSection,
  AppleButton,
  AppleGrid,
} from '@/components/apple';
import BlogCard from '@/components/blog/BlogCard';
import { ArtworkFallback } from '@/components/apple/AppleCard';

interface BlogDetailProps {
  post: BlogPost;
}

const formatContentIntoParagraphs = (content: string): JSX.Element[] => {
  const sentences = content.split(/\.(?=\s+[A-Z]|$)/).filter((s) => s.trim());
  const paragraphs: JSX.Element[] = [];

  const PARAGRAPH_SIZE = 3;
  for (let i = 0; i < sentences.length; i += PARAGRAPH_SIZE) {
    const paraSentences = sentences.slice(i, i + PARAGRAPH_SIZE);
    if (paraSentences.length > 0) {
      const paragraphText = paraSentences.map((s) => s.trim()).join('. ') + '.';
      paragraphs.push(
        <p key={i} className="text-base md:text-[17px] leading-[1.75] mb-6 text-ink-secondary">
          {paragraphText}
        </p>
      );
    }
  }

  return paragraphs;
};

const getRelatedPosts = (currentPost: BlogPost): BlogPost[] => {
  const sameCategory = blogPosts.filter(
    (post) => post.published && post.id !== currentPost.id && post.category === currentPost.category
  );
  if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
  const others = blogPosts.filter(
    (post) => post.published && post.id !== currentPost.id && post.category !== currentPost.category
  );
  return [...sameCategory, ...others].slice(0, 3);
};

const BlogDetail: React.FC<BlogDetailProps> = ({ post }) => {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas text-ink">
        Loading article...
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const contentParagraphs = formatContentIntoParagraphs(post.content);
  const relatedPosts = getRelatedPosts(post);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>{`${post.title} • Muhammad Fandu Blog`}</title>
        <meta name="description" content={post.excerpt} />
      </Head>

      <Navbar />

      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-surface text-ink pt-28 pb-14 md:pt-36 md:pb-20 border-b border-hairline">
          <div className="container-apple">
            <div className="max-w-3xl mx-auto">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors mb-8"
              >
                ← Back to Blog
              </Link>

              <div className="flex flex-wrap items-center gap-2.5 text-xs text-primary mb-4">
                <span className="font-medium">{post.category}</span>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <time dateTime={post.date} className="font-mono tabular-nums text-ink-muted">
                  {formattedDate}
                </time>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <span className="font-mono tabular-nums text-ink-muted">{post.readTime}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-ink text-balance mb-5">
                {post.title}
              </h1>

              <p className="text-base md:text-xl text-ink-muted leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="max-w-4xl mx-auto mt-10">
              <div className="relative aspect-[16/9] rounded-apple-xl overflow-hidden border border-hairline bg-surface-elevated shadow-apple-lg">
                {post.featuredImage ? (
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                ) : (
                  <ArtworkFallback title={post.title} accent={post.visualAccent} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <AppleSection background="primary" padding="md">
          <article className="max-w-[68ch] mx-auto">
            <div>{contentParagraphs}</div>

            {/* Unboxed Topics */}
            <div className="mt-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-ink-muted">
                <span className="font-semibold text-ink mr-2">Topics:</span>
                <span>{post.tags.join(' · ')}</span>
              </div>
            </div>

            {/* Share Actions */}
            <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-ink">Share this essay</h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Pass it along or start a conversation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <AppleButton
                  variant="primary"
                  size="sm"
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    post.title
                  )}&url=${encodeURIComponent(`https://muhammadfandu.com/blog/${post.slug}`)}`}
                  target="_blank"
                >
                  Share on X ↗
                </AppleButton>
                <AppleButton
                  variant="secondary"
                  size="sm"
                  href={`mailto:?subject=${encodeURIComponent(
                    post.title
                  )}&body=${encodeURIComponent(
                    `Thought you might enjoy this article: ${post.title} - https://muhammadfandu.com/blog/${post.slug}`
                  )}`}
                >
                  Email Article
                </AppleButton>
              </div>
            </div>
          </article>
        </AppleSection>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <AppleSection background="secondary" padding="md">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-primary tracking-wide mb-1">
                  Continue Reading
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                  Related Articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-medium text-primary hover:text-primary-hover whitespace-nowrap shrink-0"
              >
                All articles →
              </Link>
            </div>
            <AppleGrid columns={3} gap="lg">
              {relatedPosts.map((related) => (
                <BlogCard
                  key={related.slug}
                  post={related}
                  onClick={() => router.push(`/blog/${related.slug}`)}
                />
              ))}
            </AppleGrid>
          </AppleSection>
        )}
      </main>

      <Footer />
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = blogPosts
    .filter((post) => post.published)
    .map((post) => ({
      params: { slug: post.slug },
    }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const post = blogPosts.find((p) => p.slug === params?.slug);

  if (!post || !post.published) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
    },
  };
};

export default BlogDetail;
