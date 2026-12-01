import { useState } from 'react';
import { Check, MessageSquare } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';
import { COMMUNITY_DISCUSSIONS, VETTED_JOBS } from '../data/community';

interface CommunityPageProps {
  onNavigate: (path: string) => void;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [jobType, setJobType] = useState<'All' | 'Project' | 'Retainer' | 'Contract'>('All');
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberTrack, setMemberTrack] = useState('Web Development');
  const [joined, setJoined] = useState(false);
  const [formError, setFormError] = useState('');

  const filteredJobs =
    jobType === 'All' ? VETTED_JOBS : VETTED_JOBS.filter((j) => j.type === jobType);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail.trim())) {
      setFormError('Please provide your name and a valid email address.');
      return;
    }
    setFormError('');
    setJoined(true);
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Community"
        title="Freelancer's Colony"
        accentWord="Community"
        description="Connect with 10,000+ independent creatives and engineers for Q&A sessions, vetted contract roles, and mastermind circles."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Discussions & Vetted Job Board */}
          <div className="space-y-10 lg:col-span-7">
            {/* Discussions */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#141413]">
                Active Forum Threads
              </h2>
              <div className="mt-4 divide-y divide-black/[0.08] rounded-xl border border-black/[0.08] bg-white">
                {COMMUNITY_DISCUSSIONS.map((disc) => (
                  <div key={disc.id} className="p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-medium text-[#EA580C]">{disc.topic}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>
                        {disc.author} ({disc.role})
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{disc.updatedAt}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#141413]">
                      {disc.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span className="font-mono tabular-nums">{disc.replies} replies</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Board */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold text-[#141413]">
                  Vetted Opportunity Board
                </h2>
                <div className="inline-flex rounded-lg bg-[#F4F2EE] p-1">
                  {(['All', 'Project', 'Retainer', 'Contract'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setJobType(t)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        jobType === t
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-[#57534E] hover:text-[#141413]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-4">
                {filteredJobs.map((job) => {
                  const applied = appliedJobIds.includes(job.id);
                  return (
                    <article
                      key={job.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-black/[0.08] bg-white p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-medium text-[#EA580C]">{job.type}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{job.client}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{job.location}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{job.postedAt}</span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#141413]">
                          {job.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs tabular-nums text-[#44403C]">
                          Budget: {job.budget}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setAppliedJobIds((prev) =>
                            prev.includes(job.id) ? prev : [...prev, job.id]
                          )
                        }
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          applied
                            ? 'border border-emerald-700/30 bg-emerald-50 text-emerald-800'
                            : 'bg-[#141413] text-white hover:bg-[#EA580C]'
                        }`}
                      >
                        {applied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Interest Sent</span>
                          </>
                        ) : (
                          <span>Express Interest</span>
                        )}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Meetup Image & Join Form */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-white">
              <MediaFrame
                src="/src/assets/images/community_collab_meetup_1796164928746.jpg"
                alt="Freelancer's Colony member roundtable"
              />
              <div className="p-6">
                <h2 className="font-display text-xl font-bold text-[#141413]">
                  Request Member Invite
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Get access to weekly Q&amp;A sessions with Michael Edet, mastermind groups, and
                  private portfolio critique threads.
                </p>

                {joined ? (
                  <div className="mt-5 rounded-lg border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <p className="font-semibold">Invite sent to {memberEmail}</p>
                    <p className="mt-1 text-xs">
                      Welcome aboard, {memberName}. Check your email to activate your {memberTrack}{' '}
                      circle profile.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleJoinSubmit} className="mt-5 space-y-3.5">
                    <div>
                      <label htmlFor="comm-name" className="block text-xs font-medium text-[#141413]">
                        Full Name
                      </label>
                      <input
                        id="comm-name"
                        type="text"
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3 py-2 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comm-email"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Email Address
                      </label>
                      <input
                        id="comm-email"
                        type="email"
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3 py-2 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comm-track"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Primary Discipline
                      </label>
                      <select
                        id="comm-track"
                        value={memberTrack}
                        onChange={(e) => setMemberTrack(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3 py-2 text-sm text-[#141413] focus:border-[#EA580C] focus:outline-none"
                      >
                        <option>Web Development</option>
                        <option>UI/UX Design</option>
                        <option>Content Creation</option>
                        <option>Digital Marketing &amp; Music</option>
                      </select>
                    </div>

                    {formError && <p className="text-xs text-red-700">{formError}</p>}

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                    >
                      Join Community
                    </button>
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
