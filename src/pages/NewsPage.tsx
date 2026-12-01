import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';
import { NEWS_ARTICLES } from '../data/news';
import { NewsArticle } from '../types';

interface NewsPageProps {
  onNavigate: (path: string) => void;
}

export function NewsPage({ onNavigate }: NewsPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const featured = NEWS_ARTICLES.find((n) => n.featured) || NEWS_ARTICLES[0];
  const rest = NEWS_ARTICLES.filter((n) => n.id !== featured.id);

  return (
    <div>
      <PageHeader
        sectionLabel="News & Updates"
        title="Latest"
        accentWord="News & Updates"
        description="Platform launches, new curriculum announcements, community meetups, and partner programs."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <article className="grid overflow-hidden rounded-xl border border-black/[0.08] bg-white lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MediaFrame
              src={featured.image}
              alt={featured.title}
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-medium text-[#EA580C]">
              Featured Release &middot; {featured.date}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{featured.summary}</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSelectedArticle(featured)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {rest.map((article) => (
            <article
              key={article.id}
              className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
            >
              <MediaFrame src={article.image} alt={article.title} />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#EA580C]">{article.date}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{article.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                >
                  <span>Read Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#EA580C]">{selectedArticle.date}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#141413]">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close news story"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#44403C]">
              {selectedArticle.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex justify-end border-t border-black/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
