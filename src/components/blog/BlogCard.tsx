import React, { useState } from 'react';
import Image from 'next/image';
import { BlogPost } from '@/data/blog';
import { ArtworkFallback } from '../apple/AppleCard';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
  onClick?: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, featured = false, onClick }) => {
  const [imgError, setImgError] = useState(false);

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article
      onClick={onClick}
      className={`
        group flex flex-col h-full overflow-hidden rounded-apple-lg bg-surface-elevated
        border border-hairline transition-all duration-apple ease-apple
        ${onClick ? 'cursor-pointer hover:shadow-apple-lg hover:-translate-y-0.5' : ''}
        ${featured ? 'shadow-apple' : ''}
      `}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        {post.featuredImage && !imgError ? (
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            onError={() => setImgError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-apple-slow ease-apple group-hover:scale-[1.03]"
          />
        ) : (
          <ArtworkFallback title={post.title} accent={post.visualAccent} />
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted mb-2.5">
          <span className="font-medium text-primary">
            {featured ? `Featured · ${post.category}` : post.category}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date} className="font-mono tabular-nums">
            {formattedDate}
          </time>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{post.readTime}</span>
        </div>

        <h3 className="text-lg font-semibold text-ink tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-apple">
          {post.title}
        </h3>

        <p className="text-ink-muted text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
          {post.excerpt}
        </p>

        <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <span className="text-xs text-ink-muted truncate">
            {post.tags.slice(0, 3).join(' · ')}
          </span>
          <span className="text-xs font-semibold text-primary whitespace-nowrap shrink-0">
            Read →
          </span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
export type { BlogCardProps };
