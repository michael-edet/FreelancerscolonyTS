import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const SPECIALIZATIONS = [
  { name: 'Web Development', level: 95 },
  { name: 'UI/UX Design', level: 90 },
  { name: 'Content Creation', level: 85 },
  { name: 'Digital Marketing', level: 80 },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageHeader
        sectionLabel="About"
        title="About"
        accentWord="Michael Edet"
        description="Professional freelancer, software builder, and educator with over 8 years of experience guiding independent practitioners."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-white">
              <MediaFrame
                src="/src/assets/images/hero_michael_edet_1796164926761.jpg"
                alt="Michael Edet"
                aspectClass="aspect-[4/3]"
              />
              <div className="space-y-2.5 p-6 text-sm text-[#57534E]">
                <p className="font-display text-lg font-semibold text-[#141413]">Michael Edet</p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#EA580C]" />
                  <span>Uyo, Nigeria &middot; Remote Worldwide</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#EA580C]" />
                  <a href="tel:+2349026394593" className="font-mono hover:text-[#141413]">
                    +234 902 639 4593
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#EA580C]" />
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="font-medium text-[#EA580C] hover:underline"
                  >
                    Send Direct Inquiry
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-[#44403C]">
              <h2 className="font-display text-2xl font-bold text-[#141413]">
                8+ Years Building Independent Client Work
              </h2>
              <p>
                Hello! I&apos;m Michael Edet, a professional freelancer and instructor with over 8
                years of hands-on experience across web engineering, interface design, content
                production, and digital marketing. I founded Freelancer&apos;s Colony to organize
                the exact templates, courses, and peer feedback loops I wished existed when I
                started.
              </p>
              <p>
                Having delivered projects ranging from agile startup launches to enterprise digital
                initiatives, I focus on practical clarity—helping freelancers price accurately,
                communicate reliably, and ship high-craft work for global clients.
              </p>
            </div>

            <div className="rounded-xl border border-black/[0.08] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#141413]">
                Core Specializations
              </h3>
              <div className="mt-5 space-y-4">
                {SPECIALIZATIONS.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#141413]">{skill.name}</span>
                      <span className="font-mono text-xs tabular-nums text-[#57534E]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#ECE8E1]">
                      <div
                        className="h-full rounded-full bg-[#EA580C]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/education"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/education');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#EA580C]"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-5 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
              >
                <span>Book Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
