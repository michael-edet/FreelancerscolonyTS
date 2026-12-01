import { useMemo, useState } from 'react';
import { Check, Download, Search, X } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { RESOURCE_ITEMS } from '../data/resources';
import { ResourceCategory, ResourceItem } from '../types';

interface ResourcesPageProps {
  onNavigate: (path: string) => void;
  initialHash?: string;
}

export function ResourcesPage({ onNavigate, initialHash }: ResourcesPageProps) {
  const initialCategory: 'all' | ResourceCategory =
    initialHash === 'ebooks' || initialHash === 'templates' || initialHash === 'tools'
      ? initialHash
      : 'all';

  const [category, setCategory] = useState<'all' | ResourceCategory>(initialCategory);
  const [query, setQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCE_ITEMS.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const handleDownload = (item: ResourceItem) => {
    setDownloadedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Resources"
        title="Freelancer"
        accentWord="Resources"
        description="Curated eBooks, client proposal and contract templates, and vetted workflow tools arranged for daily independent work."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-6 md:flex-row md:items-center">
          <div className="inline-flex flex-wrap rounded-lg bg-[#F4F2EE] p-1">
            {(
              [
                { id: 'all', label: 'All Resources' },
                { id: 'ebooks', label: 'eBooks Library' },
                { id: 'templates', label: 'Templates' },
                { id: 'tools', label: 'Tools & Apps' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  category === tab.id
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search eBooks, templates..."
              aria-label="Search resources"
              className="w-full rounded-lg border border-black/15 bg-white py-2 pl-9 pr-3 text-sm text-[#141413] placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="my-12 rounded-xl border border-black/[0.08] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#141413]">No matching resources found</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-4 rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isDownloaded = downloadedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  id={item.category}
                  className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-medium capitalize text-[#EA580C]">
                        {item.category}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{item.format}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-xs text-[#44403C]">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isDownloaded
                          ? 'border border-emerald-700/30 bg-emerald-50 text-emerald-800'
                          : 'bg-[#141413] text-white hover:bg-[#EA580C]'
                      }`}
                    >
                      {isDownloaded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Saved to Library</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-3.5 w-3.5" />
                          <span>Get Resource</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedResource(item)}
                      className="rounded-lg border border-black/15 px-3.5 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                    >
                      Preview
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Resource Preview Modal */}
      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedResource.title}
        >
          <div className="w-full max-w-lg rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#EA580C]">
                  {selectedResource.format} &middot; {selectedResource.updatedAt}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#141413]">
                  {selectedResource.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              {selectedResource.downloadPreview}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="rounded-lg border border-black/15 px-4 py-2 text-xs font-semibold text-[#141413]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDownload(selectedResource);
                  setSelectedResource(null);
                }}
                className="rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C]"
              >
                Save Resource
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
