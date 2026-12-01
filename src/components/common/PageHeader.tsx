import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  accentWord?: string;
  description: string;
  folderHint?: string;
  onNavigate: (path: string) => void;
}

export function PageHeader({
  sectionLabel,
  title,
  accentWord,
  description,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="border-b border-black/[0.08] bg-[#F4F2EE]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#57534E]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#141413] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#78716C]" aria-hidden="true" />
          <span className="font-medium text-[#141413]">{sectionLabel}</span>
        </nav>

        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl lg:text-5xl">
          {title}{' '}
          {accentWord ? <span className="text-[#EA580C]">{accentWord}</span> : null}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E]">
          {description}
        </p>
      </div>
    </section>
  );
}
