import { useState } from 'react';
import { ArrowRight, Check, Play, ShoppingBag } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { BLOG_POSTS, PODCAST_EPISODES, VIDEO_ITEMS } from '../data/content';
import { COURSES, TUTORIALS, WORKSHOPS } from '../data/education';
import { NEWS_ARTICLES } from '../data/news';
import { EXTRA_SERVICES } from '../data/services';
import { STORE_PRODUCTS } from '../data/store';
import { StoreProduct } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onAddToCart: (product: StoreProduct) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function HomePage({
  onNavigate,
  onAddToCart,
  cartCount,
  onOpenCart,
}: HomePageProps) {
  const [eduTab, setEduTab] = useState<'courses' | 'tutorials' | 'workshops'>('courses');
  const [contentTab, setContentTab] = useState<'blog' | 'videos' | 'podcasts'>('blog');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [registeredWorkshopIds, setRegisteredWorkshopIds] = useState<string[]>([]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  const featuredNews = NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.filter((a) => a.id !== featuredNews.id);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F7]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#57534E]">
                Led by{' '}
                <a
                  href="/about"
                  onClick={(e) => handleNavClick(e, '/about')}
                  className="font-semibold text-[#EA580C] underline decoration-[#EA580C]/40 underline-offset-4 hover:decoration-[#EA580C]"
                >
                  Michael Edet
                </a>{' '}
                · Instructor &amp; Independent Practitioner
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#141413]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
              >
                Practical tools and training for{' '}
                <span className="text-[#EA580C]">Freelancer&apos;s Colony</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
                A unified platform for independent professionals offering curated eBooks, client
                templates, digital product kits, structured courses, and a peer community built for
                steady client growth.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/resources"
                  onClick={(e) => handleNavClick(e, '/resources')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C] whitespace-nowrap shrink-0"
                >
                  <span>Explore Resources</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/community"
                  onClick={(e) => handleNavClick(e, '/community')}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:border-[#141413] whitespace-nowrap shrink-0"
                >
                  <span>Join Community</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#ECE8E1]">
                <img
                  src="/src/assets/images/hero_michael_edet_1796164926761.jpg"
                  alt="Michael Edet at his studio workstation"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width KPI Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-2 divide-y divide-black/[0.08] rounded-xl border border-black/[0.08] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#141413] sm:text-3xl">
                50+
              </p>
              <p className="mt-1 text-sm text-[#57534E]">eBooks &amp; Guides</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#141413] sm:text-3xl">
                200+
              </p>
              <p className="mt-1 text-sm text-[#57534E]">Video Tutorials</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#141413] sm:text-3xl">
                10,000+
              </p>
              <p className="mt-1 text-sm text-[#57534E]">Community Members</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#141413] sm:text-3xl">
                15+
              </p>
              <p className="mt-1 text-sm text-[#57534E]">Comprehensive Courses</p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Overview */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Freelancer <span className="text-[#EA580C]">Resources</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#57534E]">
                Direct access to operational playbooks, contract templates, and vetted daily tools.
              </p>
            </div>
            <a
              href="/resources"
              onClick={(e) => handleNavClick(e, '/resources')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0"
            >
              <span>Open Resources Directory</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#EA580C]">01. Playbooks</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                  eBooks Library
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Practical guides covering value-based pricing, scoping proposals, and independent
                  software delivery.
                </p>
              </div>
              <a
                href="/resources#ebooks"
                onClick={(e) => handleNavClick(e, '/resources#ebooks')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#EA580C]"
              >
                <span>Browse eBooks</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#EA580C]">02. Operations</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                  Client Templates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Editable statements of work, milestone invoices, and service contracts ready for
                  daily client engagements.
                </p>
              </div>
              <a
                href="/resources#templates"
                onClick={(e) => handleNavClick(e, '/resources#templates')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#EA580C]"
              >
                <span>Get Templates</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-6">
              <div>
                <p className="font-mono text-xs font-medium text-[#EA580C]">03. Tooling</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                  Tools &amp; Apps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Vetted stack for international payouts, async client reviews, accessibility audits,
                  and project tracking.
                </p>
              </div>
              <a
                href="/resources#tools"
                onClick={(e) => handleNavClick(e, '/resources#tools')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#EA580C]"
              >
                <span>Explore Tools</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Store Preview */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F7]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Freelancer <span className="text-[#EA580C]">Store</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#57534E]">
                Ready-to-use kits, full engineering courses, and Figma design systems.
              </p>
            </div>

            <div className="flex items-center gap-4">
              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#141413] hover:border-[#EA580C]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#EA580C]" />
                  <span className="font-mono tabular-nums">Cart ({cartCount})</span>
                </button>
              )}
              <a
                href="/store"
                onClick={(e) => handleNavClick(e, '/store')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0"
              >
                <span>View All Products</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STORE_PRODUCTS.slice(0, 3).map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
              >
                <MediaFrame src={product.image} alt={product.title} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#57534E]">{product.category}</span>
                      <span className="font-mono text-base font-semibold tabular-nums text-[#141413]">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
                    >
                      Add to Cart
                    </button>
                    <a
                      href="/store"
                      onClick={(e) => handleNavClick(e, '/store')}
                      className="inline-flex items-center justify-center rounded-lg border border-black/15 px-3.5 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                    >
                      Details
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education Hub */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Education <span className="text-[#EA580C]">Hub</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#57534E]">
                Switch between structured courses, focused video tutorials, and upcoming live
                workshops.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                role="tablist"
                aria-label="Education Hub Categories"
                className="inline-flex rounded-lg bg-[#F4F2EE] p-1"
              >
                {(['courses', 'tutorials', 'workshops'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={eduTab === tab}
                    onClick={() => setEduTab(tab)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold capitalize whitespace-nowrap shrink-0 transition-colors ${
                      eduTab === tab
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#57534E] hover:text-[#141413]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <a
                href="/education"
                onClick={(e) => handleNavClick(e, '/education')}
                className="hidden items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] sm:inline-flex whitespace-nowrap shrink-0"
              >
                <span>Full Hub</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {eduTab === 'courses' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#FAF9F7]"
                >
                  <MediaFrame src={course.image} alt={course.title} />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-mono tabular-nums text-[#141413]">
                          {course.rating} ({course.reviewsCount})
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="font-mono tabular-nums">{course.duration}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{course.level}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {course.description}
                      </p>
                    </div>
                    <a
                      href="/education#courses"
                      onClick={(e) => handleNavClick(e, '/education#courses')}
                      className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
                    >
                      View Curriculum
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {eduTab === 'tutorials' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TUTORIALS.map((tutorial) => (
                <article
                  key={tutorial.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#FAF9F7]"
                >
                  <div className="relative">
                    <MediaFrame src={tutorial.image} alt={tutorial.title} />
                    <button
                      type="button"
                      onClick={() => onNavigate('/education#tutorials')}
                      aria-label={`Open tutorial ${tutorial.title}`}
                      className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141413]/90 text-white transition-colors hover:bg-[#EA580C]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span>{tutorial.topic}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="font-mono tabular-nums">{tutorial.views}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="font-mono tabular-nums">{tutorial.duration}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                        {tutorial.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {tutorial.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {eduTab === 'workshops' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {WORKSHOPS.map((workshop) => {
                const isRegistered = registeredWorkshopIds.includes(workshop.id);
                return (
                  <article
                    key={workshop.id}
                    className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                        <span className="font-mono font-semibold text-[#EA580C]">
                          {workshop.month} {workshop.day}
                        </span>
                        <span className="font-mono tabular-nums">{workshop.time}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#141413]">
                        {workshop.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {workshop.description}
                      </p>
                      <p className="mt-3 font-mono text-xs tabular-nums text-[#57534E]">
                        {isRegistered
                          ? `${workshop.seatsLeft - 1} seats remaining`
                          : `${workshop.seatsLeft} seats left`}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRegisteredWorkshopIds((prev) =>
                          prev.includes(workshop.id) ? prev : [...prev, workshop.id]
                        )
                      }
                      className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isRegistered
                          ? 'border border-emerald-700/30 bg-emerald-50 text-emerald-800'
                          : 'bg-[#141413] text-white hover:bg-[#EA580C]'
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Seat Reserved</span>
                        </>
                      ) : (
                        <span>Reserve Seat</span>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Content Creation */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F7]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Content <span className="text-[#EA580C]">Creation</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#57534E]">
                Read field-tested freelance articles, watch workflow teardowns, or listen to
                podcast episodes.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                role="tablist"
                aria-label="Content Creation Channels"
                className="inline-flex rounded-lg bg-[#ECE8E1] p-1"
              >
                {(['blog', 'videos', 'podcasts'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={contentTab === tab}
                    onClick={() => setContentTab(tab)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold capitalize whitespace-nowrap shrink-0 transition-colors ${
                      contentTab === tab
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#57534E] hover:text-[#141413]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <a
                href="/content"
                onClick={(e) => handleNavClick(e, '/content')}
                className="hidden items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] sm:inline-flex whitespace-nowrap shrink-0"
              >
                <span>All Content</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {contentTab === 'blog' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{post.excerpt}</p>
                    </div>
                    <a
                      href="/content#blog"
                      onClick={(e) => handleNavClick(e, '/content#blog')}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {contentTab === 'videos' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                        {video.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{video.summary}</p>
                    </div>
                    <a
                      href="/content#videos"
                      onClick={(e) => handleNavClick(e, '/content#videos')}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                    >
                      <span>Watch Breakdown</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {contentTab === 'podcasts' && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PODCAST_EPISODES.map((ep) => (
                <article
                  key={ep.id}
                  className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-mono font-medium text-[#EA580C]">
                        EP {ep.episodeNumber}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-mono tabular-nums">{ep.duration}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{ep.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                      {ep.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{ep.excerpt}</p>
                  </div>
                  <a
                    href="/content#benefits"
                    onClick={(e) => handleNavClick(e, '/content#benefits')}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                  >
                    <span>Listen &amp; Show Notes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Extra Services */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Extra <span className="text-[#EA580C]">Services</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#57534E]">
                Dedicated promotional and audience-growth campaigns for independent musicians and
                creators.
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => handleNavClick(e, '/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0"
            >
              <span>Compare Service Plans</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EXTRA_SERVICES.map((service, index) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-6"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#EA580C]">
                    0{index + 1}. {service.startingPrice}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-sm text-[#44403C]">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  onClick={(e) =>
                    handleNavClick(e, `/contact?service=${encodeURIComponent(service.title)}`)
                  }
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
                >
                  Request Campaign
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Community */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F7]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Latest News */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                  Latest <span className="text-[#EA580C]">News &amp; Updates</span>
                </h2>
                <a
                  href="/news"
                  onClick={(e) => handleNavClick(e, '/news')}
                  className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0"
                >
                  All News
                </a>
              </div>

              <article className="mt-6 overflow-hidden rounded-xl border border-black/[0.08] bg-white">
                <MediaFrame src={featuredNews.image} alt={featuredNews.title} />
                <div className="p-6">
                  <p className="text-xs font-medium text-[#EA580C]">{featuredNews.date}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                    {featuredNews.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {featuredNews.summary}
                  </p>
                  <a
                    href="/news"
                    onClick={(e) => handleNavClick(e, '/news')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>

              <div className="mt-4 divide-y divide-black/[0.08] rounded-xl border border-black/[0.08] bg-white">
                {secondaryNews.map((item) => (
                  <a
                    key={item.id}
                    href="/news"
                    onClick={(e) => handleNavClick(e, '/news')}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#FAF9F7]"
                  >
                    <div>
                      <p className="text-xs text-[#57534E]">{item.date}</p>
                      <h4 className="mt-0.5 text-sm font-semibold text-[#141413]">{item.title}</h4>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#57534E]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Community & Newsletter */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="rounded-xl border border-black/[0.08] bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413]">
                  Join the <span className="text-[#EA580C]">Community</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Connect with 10,000+ independent builders for weekly Q&amp;A sessions, vetted
                  contract leads, and accountability masterminds.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#44403C]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span>Exclusive discussion threads &amp; critiques</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span>Weekly live Q&amp;A with Michael Edet</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span>Vetted remote job &amp; retainer board</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span>Peer mastermind accountability circles</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/community"
                    onClick={(e) => handleNavClick(e, '/community')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                  >
                    <span>Enter Community Hub</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="/about"
                    onClick={(e) => handleNavClick(e, '/about')}
                    className="inline-flex items-center rounded-lg border border-black/15 px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                  >
                    About Michael Edet
                  </a>
                </div>
              </div>

              {/* Newsletter Box */}
              <div className="rounded-xl border border-black/[0.08] bg-[#141413] p-6 text-white sm:p-8">
                <h3 className="font-display text-xl font-semibold">Weekly Colony Dispatch</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Receive new templates, course releases, and vetted remote opportunities directly in
                  your inbox.
                </p>

                {newsletterStatus === 'success' ? (
                  <p className="mt-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                    Subscribed. Watch your inbox for Friday&apos;s resource dispatch.
                  </p>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-5 space-y-3">
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <label htmlFor="home-newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="home-newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === 'error') setNewsletterStatus('idle');
                        }}
                        placeholder="Your email address"
                        className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400 focus:border-[#EA580C] focus:outline-none"
                        required
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0"
                      >
                        Subscribe
                      </button>
                    </div>
                    {newsletterStatus === 'error' && (
                      <p className="text-xs text-red-300">Please enter a valid email address.</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
