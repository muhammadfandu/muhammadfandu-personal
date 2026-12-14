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

const renderInlineBold = (text: string): React.ReactNode[] => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const formatContentIntoBlocks = (content: string): JSX.Element[] => {
  const blocks = content
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    if (block.startsWith('## ')) {
      return (
        <h2
          key={index}
          className="text-2xl md:text-[26px] font-bold tracking-tight text-ink mt-10 mb-4 first:mt-0"
        >
          {block.replace(/^##\s+/, '')}
        </h2>
      );
    }

    if (block.startsWith('### ')) {
      return (
        <h3
          key={index}
          className="text-lg md:text-xl font-semibold tracking-tight text-ink mt-8 mb-3"
        >
          {block.replace(/^###\s+/, '')}
        </h3>
      );
    }

    if (block.startsWith('> ')) {
      return (
        <blockquote
          key={index}
          className="my-8 pl-5 border-l-2 border-primary font-serif italic text-lg md:text-xl leading-relaxed text-ink"
        >
          {renderInlineBold(block.replace(/^>\s+/, ''))}
        </blockquote>
      );
    }

    if (block.startsWith('![') && block.includes('](') && block.endsWith(')')) {
      const match = block.match(/^!\[([^\]]*)\]\(([^|)]+)(?:\|([^)]+))?\)$/);
      if (match) {
        const [, alt, src, caption] = match;
        return (
          <figure key={index} className="my-8">
            <div className="relative aspect-[16/9] rounded-apple-lg overflow-hidden border border-hairline bg-surface">
              <Image
                src={src}
                alt={alt || caption || 'Article illustration'}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-contain bg-surface"
                unoptimized={src.endsWith('.gif')}
              />
            </div>
            {caption && (
              <figcaption className="mt-2.5 text-center text-xs text-ink-muted">
                {caption}
              </figcaption>
            )}
          </figure>
        );
      }
    }

    if (block.startsWith('- ')) {
      const items = block
        .split('\n')
        .map((line) => line.replace(/^-\s+/, '').trim())
        .filter(Boolean);
      return (
        <ul key={index} className="my-5 space-y-2.5 pl-1">
          {items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex items-start gap-3 text-base md:text-[17px] leading-[1.7] text-ink-secondary"
            >
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span>{renderInlineBold(item)}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="text-base md:text-[17px] leading-[1.8] mb-6 text-ink-secondary">
        {renderInlineBold(block)}
      </p>
    );
  });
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

  const contentBlocks = formatContentIntoBlocks(post.content);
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
                {post.sourceUrl && (
                  <>
                    <span aria-hidden="true" className="text-hairline">
                      ·
                    </span>
                    <a
                      href={post.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-muted hover:text-primary transition-colors"
                    >
                      Medium ↗
                    </a>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-ink text-balance mb-5">
                {post.title}
              </h1>

              <p className="text-base md:text-xl text-ink-muted leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="max-w-4xl mx-auto mt-10">
              <figure>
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
                {post.photoCredit && (
                  <figcaption className="mt-3 text-right text-xs text-ink-muted">
                    Photo by{' '}
                    {post.photoCreditUrl ? (
                      <a
                        href={post.photoCreditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-hairline hover:text-ink transition-colors"
                      >
                        {post.photoCredit}
                      </a>
                    ) : (
                      post.photoCredit
                    )}
                  </figcaption>
                )}
              </figure>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <AppleSection background="primary" padding="md">
          <article className="max-w-[68ch] mx-auto">
            <div>{contentBlocks}</div>

            {/* Unboxed Topics */}
            <div className="mt-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-ink-muted">
                <span className="font-semibold text-ink mr-2">Topics:</span>
                <span>{post.tags.join(' · ')}</span>
              </div>
              {post.sourceUrl && (
                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-primary hover:text-primary-hover transition-colors"
                >
                  Originally published on Medium ↗
                </a>
              )}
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
