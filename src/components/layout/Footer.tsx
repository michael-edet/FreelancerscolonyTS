import { Mail, MapPin, Phone } from 'lucide-react';
import { PAGE_ROUTES } from '../../data/navigation';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const platformLinks = PAGE_ROUTES.filter((r) =>
    ['home', 'resources', 'store', 'education', 'content', 'services', 'news', 'community'].includes(
      r.id
    )
  );

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-black/[0.08] bg-[#F4F2EE] text-[#141413]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-[#141413]"
            >
              <span className="text-[#EA580C]">Freelancer&apos;s</span> Colony
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              A curated platform for independent professionals offering practical resources,
              structured education, digital toolkits, and community support led by Michael Edet.
            </p>
          </div>

          {/* Pages Directory */}
          <div>
            <h3 className="text-sm font-semibold text-[#141413]">Pages Directory</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {platformLinks.map((route) => (
                <li key={route.id}>
                  <a
                    href={route.path}
                    onClick={(e) => handleNav(e, route.path)}
                    className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & About */}
          <div>
            <h3 className="text-sm font-semibold text-[#141413]">Support &amp; Info</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                >
                  About Michael Edet
                </a>
              </li>
              <li>
                <a
                  href="/support#faqs"
                  onClick={(e) => handleNav(e, '/support#faqs')}
                  className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                >
                  FAQs &amp; Help Center
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                >
                  Email Inquiry Form
                </a>
              </li>
              <li>
                <a
                  href="/support#privacy"
                  onClick={(e) => handleNav(e, '/support#privacy')}
                  className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/support#terms"
                  onClick={(e) => handleNav(e, '/support#terms')}
                  className="text-[#57534E] transition-colors hover:text-[#EA580C]"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info (Properly formatted links from index + email html) */}
          <div>
            <h3 className="text-sm font-semibold text-[#141413]">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#57534E]">
              <li>
                <a
                  href="mailto:iamoffixial@gmail.com?subject=Enquiry%20from%20Freelancer's%20Colony"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#EA580C]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>Email Us Directly</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+2349026394593"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#EA580C]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span className="font-mono tabular-nums">+234 902 639 4593</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#EA580C]" />
                <span>Uyo, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/[0.08] pt-6 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Freelancer&apos;s Colony. All rights reserved.</p>
          <p>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="underline decoration-black/20 underline-offset-4 hover:text-[#141413]"
            >
              Open Site Map &amp; Contact Desk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
