import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { BlogPost } from '@/data/blog';
import BlogCard from './BlogCard';
import AppleGrid from '../apple/AppleGrid';
import AppleButton from '../apple/AppleButton';

interface BlogListProps {
  posts: BlogPost[];
  showFeatured?: boolean;
}

const BlogList: React.FC<BlogListProps> = ({ posts, showFeatured = true }) => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ['All', ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const isDefaultView = selectedCategory === 'All' && searchQuery.trim() === '';
  const featuredPosts = useMemo(
    () => (showFeatured && isDefaultView ? posts.filter((p) => p.featured).slice(0, 2) : []),
    [posts, showFeatured, isDefaultView]
  );
  const gridPosts = useMemo(
    () =>
      isDefaultView && featuredPosts.length > 0
        ? filteredPosts.filter((p) => !featuredPosts.some((f) => f.id === p.id))
        : filteredPosts,
    [filteredPosts, featuredPosts, isDefaultView]
  );

  const handlePostClick = (slug: string) => {
    router.push(`/blog/${slug}`);
  };

  if (posts.length === 0) {
    return (
      <div className="py-20 px-6 text-center rounded-apple-xl bg-surface border border-hairline">
        <p className="text-xs font-medium text-primary tracking-wide mb-2">
          Journal
        </p>
        <h2 className="text-2xl font-bold text-ink tracking-tight">
          New essays are on the way
        </h2>
        <p className="mt-3 text-sm md:text-base text-ink-muted max-w-md mx-auto leading-relaxed">
          Articles on frontend architecture, interactive mapping, and design craft are currently being prepared.
        </p>
        <div className="mt-7 flex justify-center">
          <AppleButton variant="primary" size="md" href="/portfolio">
            Explore Portfolio →
          </AppleButton>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-hairline">
        {categories.length > 2 ? (
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-apple bg-surface border border-hairline self-start"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-apple-sm text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-apple ${
                    active ? 'bg-surface-elevated text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs font-medium text-primary tracking-wide">
            Published Essays ({posts.length})
          </p>
        )}

        <div className="relative w-full md:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles or topics..."
            className="w-full h-10 pl-9 pr-4 text-sm bg-surface border border-hairline rounded-apple text-ink placeholder:text-ink-muted focus:bg-surface-elevated focus:border-primary focus:outline-none transition-colors"
          />
          <svg
            className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
          </svg>
        </div>
      </div>

      {/* Empty Search State */}
      {filteredPosts.length === 0 ? (
        <div className="py-16 text-center rounded-apple-lg bg-surface border border-hairline">
          <p className="text-base font-medium text-ink">No articles match your filter.</p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search term or switching topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-hover rounded-apple transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {featuredPosts.length > 0 && (
            <div>
              <p className="text-xs font-medium text-primary tracking-wide mb-4">
                Featured Essay{featuredPosts.length > 1 ? 's' : ''}
              </p>
              <div className={featuredPosts.length === 1 ? 'max-w-2xl' : ''}>
                <AppleGrid columns={featuredPosts.length === 1 ? 1 : 2} gap="lg">
                  {featuredPosts.map((post) => (
                    <BlogCard
                      key={post.id}
                      post={post}
                      featured={true}
                      onClick={() => handlePostClick(post.slug)}
                    />
                  ))}
                </AppleGrid>
              </div>
            </div>
          )}

          {gridPosts.length > 0 && (
            <div>
              {featuredPosts.length > 0 && (
                <p className="text-xs font-medium text-ink-muted tracking-wide mb-4">
                  More Articles
                </p>
              )}
              <AppleGrid columns={gridPosts.length === 1 ? 1 : gridPosts.length === 2 ? 2 : 3} gap="lg">
                {gridPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onClick={() => handlePostClick(post.slug)}
                  />
                ))}
              </AppleGrid>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BlogList;
export type { BlogListProps };
