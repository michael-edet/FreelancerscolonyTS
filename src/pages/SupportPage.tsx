import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';

interface SupportPageProps {
  onNavigate: (path: string) => void;
}

const FAQS = [
  {
    q: 'How are digital products delivered after checkout?',
    a: 'All eBooks, templates, and starter kits are delivered immediately as downloadable ZIP, PDF, Notion, and Figma links sent to the email entered in the cart drawer.',
  },
  {
    q: 'Do live workshops include replay recordings?',
    a: 'Yes. Every registered participant receives full replay access plus any accompanying spreadsheet or slide deck within 24 hours of the live session.',
  },
  {
    q: 'How do I book music promotion or targeted ad campaigns?',
    a: 'Visit the Extra Services page, choose the campaign tier that fits your release schedule, and submit your track link through the Contact inquiry form.',
  },
  {
    q: 'Can international students and clients pay or collaborate remotely?',
    a: 'Yes. Freelancer’s Colony operates globally from Uyo, Nigeria across GMT-friendly hours with remote courses, async reviews, and international billing support.',
  },
];

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <PageHeader
        sectionLabel="Support & Legal"
        title="Support,"
        accentWord="FAQs & Policies"
        description="Answers to common platform questions, help center guidance, privacy practices, and terms of service."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* FAQs */}
        <div id="faqs">
          <h2 className="font-display text-2xl font-bold text-[#141413]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-black/[0.08] rounded-xl border border-black/[0.08] bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[#141413] hover:bg-[#FAF9F7]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#EA580C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#57534E]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Help Center */}
        <div id="help" className="rounded-xl border border-black/[0.08] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#141413]">Help Center</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            Need help accessing a course syllabus, restoring a template link, or updating a
            workshop seat? Reach our support desk directly via the{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-semibold text-[#EA580C] underline underline-offset-4"
            >
              Contact Page
            </a>{' '}
            or call{' '}
            <a href="tel:+2349026394593" className="font-mono text-[#141413] hover:text-[#EA580C]">
              +234 902 639 4593
            </a>
            .
          </p>
        </div>

        {/* Privacy & Terms */}
        <div className="grid gap-6 md:grid-cols-2">
          <article id="privacy" className="rounded-xl border border-black/[0.08] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#141413]">Privacy Policy</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Email addresses submitted through the newsletter, store order drawer, or contact form
              are used strictly to deliver requested resources, workshop notifications, and direct
              replies. We never sell or broker member contact records.
            </p>
          </article>

          <article id="terms" className="rounded-xl border border-black/[0.08] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#141413]">Terms of Service</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Digital product kits and templates include a single-practitioner commercial license
              for use across unlimited client projects. Redistribution or resale of raw template
              bundles as competing packs is prohibited.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
