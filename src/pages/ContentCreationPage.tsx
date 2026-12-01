import { useState } from 'react';
import { Headphones, Pause, Play, X } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';
import { BLOG_POSTS, PODCAST_EPISODES, VIDEO_ITEMS } from '../data/content';
import { BlogPost } from '../types';

interface ContentCreationPageProps {
  onNavigate: (path: string) => void;
  initialHash?: string;
}

export function ContentCreationPage({ onNavigate, initialHash }: ContentCreationPageProps) {
  const initialTab =
    initialHash === 'videos'
      ? 'videos'
      : initialHash === 'podcasts' || initialHash === 'benefits'
        ? 'podcasts'
        : 'blog';

  const [activeTab, setActiveTab] = useState<'blog' | 'videos' | 'podcasts'>(initialTab);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [playingEpisodeId, setPlayingEpisodeId] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        sectionLabel="Content Creation"
        title="Content"
        accentWord="Creation"
        description="Articles, video breakdowns, and podcast conversations on pricing, web engineering, and sustainable independent work."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
          <div
            role="tablist"
            aria-label="Content Channels"
            className="inline-flex rounded-lg bg-[#F4F2EE] p-1"
          >
            {(['blog', 'videos', 'podcasts'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-4 py-2 text-xs font-semibold capitalize whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="text-xs font-semibold text-[#EA580C] hover:text-[#C2410C]"
          >
            Need Music Promotion or Ad Campaigns? View Extra Services &rarr;
          </a>
        </div>

        {activeTab === 'blog' && (
          <div id="blog" className="mt-8 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
              >
                <MediaFrame src={post.image} alt={post.title} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-medium text-[#EA580C]">{post.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(post)}
                    className="mt-6 w-full rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#EA580C]"
                  >
                    Read Full Article
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div id="videos" className="mt-8 grid gap-6 md:grid-cols-3">
            {VIDEO_ITEMS.map((video) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
              >
                <MediaFrame src={video.image} alt={video.title} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-mono tabular-nums text-[#141413]">
                        {video.duration}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-mono tabular-nums">{video.views}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{video.publishedAgo}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                      {video.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{video.summary}</p>
                  </div>
                  <a
                    href="/education#tutorials"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/education#tutorials');
                    }}
                    className="mt-6 inline-flex items-center justify-center rounded-lg border border-black/15 px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                  >
                    Open Related Tutorials
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'podcasts' && (
          <div id="benefits" className="mt-8 space-y-4">
            {PODCAST_EPISODES.map((ep) => {
              const isPlaying = playingEpisodeId === ep.id;
              return (
                <article
                  key={ep.id}
                  className="grid gap-6 rounded-xl border border-black/[0.08] bg-white p-6 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-3">
                    <MediaFrame src={ep.image} alt={ep.title} aspectClass="aspect-[4/3]" />
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-mono font-semibold text-[#EA580C]">
                        Episode {ep.episodeNumber}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-mono tabular-nums">{ep.duration}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{ep.date}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                      {ep.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{ep.excerpt}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#44403C]">
                      {ep.showNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setPlayingEpisodeId((prev) => (prev === ep.id ? null : ep.id))
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C]"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span>Pause Episode</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>Play Preview</span>
                          </>
                        )}
                      </button>

                      {isPlaying && (
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#141413]">
                          <Headphones className="h-4 w-4 text-[#EA580C]" />
                          <span>Playing show notes briefing ({ep.duration})</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Blog Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#57534E]">
                  <span className="font-medium text-[#EA580C]">{activeArticle.category}</span>{' '}
                  &middot; {activeArticle.date} &middot; {activeArticle.readTime}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#141413]">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#44403C]">
              {activeArticle.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex justify-end border-t border-black/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
