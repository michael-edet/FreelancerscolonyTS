import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { EXTRA_SERVICES } from '../data/services';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      <PageHeader
        sectionLabel="Extra Services"
        title="Extra"
        accentWord="Services"
        description="Music promotion, targeted social advertising campaigns, and monthly audience growth strategy for independent artists and creators."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {EXTRA_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-6"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#EA580C]">
                  0{index + 1}. {service.startingPrice}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#141413]">
                  {service.title}
                </h2>
                <p className="mt-2 text-xs text-[#57534E]">{service.turnaround}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-4 text-sm text-[#44403C]">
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
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/contact?service=${encodeURIComponent(service.title)}`);
                }}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                <span>Start Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
