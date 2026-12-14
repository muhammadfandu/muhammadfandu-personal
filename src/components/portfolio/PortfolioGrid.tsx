import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { Project, categories as portfolioCategories } from '@/data/portfolio';
import AppleGrid from '../apple/AppleGrid';
import AppleCard, { ArtworkFallback } from '../apple/AppleCard';
import AppleButton from '../apple/AppleButton';

interface PortfolioGridProps {
  projects: Project[];
  showFilters?: boolean;
}

const categoryLabels: Record<Project['category'], string> = {
  web: 'Web Engineering',
  design: 'Design & Identity',
  consulting: 'Consulting',
};

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects, showFilters = true }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleCardClick = (projectId: string) => {
    router.push(`/portfolio/${projectId}`);
  };

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-hairline">
          {portfolioCategories.length > 2 ? (
            <div
              role="tablist"
              aria-label="Filter portfolio projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-apple bg-surface border border-hairline"
            >
              {portfolioCategories.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3.5 py-2 rounded-apple-sm text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-apple ${
                      active
                        ? 'bg-surface-elevated text-ink shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {category.name}{' '}
                    <span className="font-mono tabular-nums text-[11px] opacity-70">
                      ({category.count})
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-xs font-medium text-primary tracking-wide">
              Live Web Applications
            </p>
          )}

          <p className="text-xs text-ink-muted font-mono tabular-nums">
            Showing {filteredProjects.length} of {projects.length} works
          </p>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center rounded-apple-lg bg-surface border border-hairline">
          <p className="text-base font-medium text-ink">No projects found in this category.</p>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="mt-3 text-sm font-medium text-primary hover:text-primary-hover"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <AppleGrid columns={filteredProjects.length <= 2 ? 2 : 3} gap="lg">
          {filteredProjects.map((project) => {
            const year = project.date ? project.date.slice(0, 4) : '';
            const metaParts = [year, project.client].filter(Boolean).join(' · ');

            return (
              <AppleCard
                key={project.id}
                image={project.image}
                title={project.title}
                description={project.description}
                kicker={
                  project.featured
                    ? `Featured · ${categoryLabels[project.category]}`
                    : categoryLabels[project.category]
                }
                meta={metaParts}
                featured={project.featured}
                visualAccent={project.visualAccent}
                onClick={() => handleCardClick(project.id)}
                footer={
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-primary group-hover:text-primary-hover transition-colors whitespace-nowrap shrink-0">
                        Case Study →
                      </span>
                      {project.liveUrl && project.liveUrl.startsWith('http') && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-medium text-ink-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
                        >
                          Live App ↗
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewProject(project);
                      }}
                      className="text-xs font-medium text-ink-muted hover:text-ink px-2.5 py-1.5 rounded-apple-sm hover:bg-surface transition-colors whitespace-nowrap shrink-0"
                    >
                      Quick Preview
                    </button>
                  </div>
                }
              />
            );
          })}
        </AppleGrid>
      )}

      {/* Fullscreen Lightbox Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="w-full max-w-3xl rounded-apple-xl overflow-hidden bg-surface-elevated border border-hairline shadow-apple-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-surface">
              {previewProject.image ? (
                <Image
                  src={previewProject.image}
                  alt={previewProject.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 768px"
                />
              ) : (
                <ArtworkFallback
                  title={previewProject.title}
                  accent={previewProject.visualAccent}
                />
              )}
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-ink-muted mb-2">
                <span className="font-medium text-primary">
                  {categoryLabels[previewProject.category]}
                </span>
                {previewProject.client && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{previewProject.client}</span>
                  </>
                )}
                {previewProject.date && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {previewProject.date.slice(0, 4)}
                    </span>
                  </>
                )}
              </div>

              <h3
                id="lightbox-project-title"
                className="text-2xl font-bold text-ink tracking-tight"
              >
                {previewProject.title}
              </h3>

              <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                {previewProject.longDescription || previewProject.description}
              </p>

              <p className="mt-4 text-xs text-ink-secondary">
                {previewProject.technologies.join(' · ')}
              </p>

              <div className="mt-6 pt-5 border-t border-hairline flex flex-wrap items-center justify-end gap-3">
                <AppleButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setPreviewProject(null)}
                >
                  Close
                </AppleButton>
                {previewProject.liveUrl && previewProject.liveUrl.startsWith('http') && (
                  <AppleButton
                    variant="secondary"
                    size="sm"
                    href={previewProject.liveUrl}
                    target="_blank"
                  >
                    Open Live App ↗
                  </AppleButton>
                )}
                <AppleButton
                  variant="primary"
                  size="sm"
                  href={`/portfolio/${previewProject.id}`}
                >
                  Open Full Case Study →
                </AppleButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioGrid;
export type { PortfolioGridProps };
