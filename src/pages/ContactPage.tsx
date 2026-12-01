import { useState } from 'react';
import { ArrowRight, CheckCircle2, FolderTree, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { PAGE_ROUTES } from '../data/navigation';

interface ContactPageProps {
  onNavigate: (path: string) => void;
  initialService?: string;
}

export function ContactPage({ onNavigate, initialService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(
    initialService ? `Inquiry: ${initialService}` : 'Inquiry from Website'
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = `mailto:iamoffixial@gmail.com?subject=${encodeURIComponent(
    subject || 'Inquiry from Website'
  )}&body=${encodeURIComponent(
    message ? `${message}\n\nFrom: ${name || 'Website Visitor'} (${email || 'N/A'})` : ''
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Contact & Directory"
        title="Contact &"
        accentWord="Site Directory"
        description="Send an email inquiry directly to Michael Edet or jump to any linked page across the Freelancer's Colony workspace."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-black/[0.08] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#141413]">
                Direct Email Inquiry
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                Submit your project details, course questions, or music promotion brief below.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-700/25 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-emerald-950">
                        Inquiry Prepared &amp; Logged
                      </h3>
                      <p className="mt-1 text-sm text-emerald-900">
                        Thank you, {name}. Your message regarding &ldquo;{subject}&rdquo; is ready.
                        You can also launch your native mail client immediately below.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setMessage('');
                          }}
                          className="rounded-lg border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141413]"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#141413]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="mt-1.5 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#141413]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#141413]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Inquiry from Website"
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#141413]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your project timeline, training question, or promotional campaign goals..."
                      className="mt-1.5 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                      required
                    />
                  </div>

                  {error && <p className="text-xs text-red-700">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
                    >
                      Send Inquiry
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] underline decoration-black/20 underline-offset-4 hover:text-[#EA580C]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#EA580C]" />
                      <span>Email Us via Default Mail App</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Direct Channels & Linked Page Architecture */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-black/[0.08] bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-[#141413]">
                Direct Channels
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#57534E]">
                <li>
                  <a
                    href="mailto:iamoffixial@gmail.com?subject=Enquiry%20from%20Freelancer's%20Colony"
                    className="inline-flex items-center gap-2.5 font-medium text-[#141413] hover:text-[#EA580C]"
                  >
                    <Mail className="h-4 w-4 text-[#EA580C]" />
                    <span>iamoffixial@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+2349026394593"
                    className="inline-flex items-center gap-2.5 font-mono text-sm text-[#141413] hover:text-[#EA580C]"
                  >
                    <Phone className="h-4 w-4 text-[#EA580C]" />
                    <span>+234 902 639 4593</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#EA580C]" />
                  <span>Uyo, Akwa Ibom State, Nigeria</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-black/[0.08] bg-white p-6">
              <div className="flex items-center gap-2">
                <FolderTree className="h-4 w-4 text-[#EA580C]" />
                <h2 className="font-display text-lg font-semibold text-[#141413]">
                  Linked Pages &amp; Folders
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#57534E]">
                Every route and legacy HTML path is unified under one directory.
              </p>
              <ul className="mt-4 divide-y divide-black/[0.06]">
                {PAGE_ROUTES.map((route) => (
                  <li key={route.id} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={route.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(route.path);
                      }}
                      className="group flex items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <span className="font-medium text-[#141413] group-hover:text-[#EA580C]">
                          {route.label}
                        </span>
                        <span className="ml-2 font-mono text-[11px] text-[#78716C]">
                          {route.path}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#78716C] group-hover:text-[#EA580C]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
