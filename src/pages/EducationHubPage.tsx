import { useState } from 'react';
import { Check, Play, X } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';
import { COURSES, TUTORIALS, WORKSHOPS } from '../data/education';
import { CourseItem, TutorialItem } from '../types';

interface EducationHubPageProps {
  onNavigate: (path: string) => void;
  initialHash?: string;
}

export function EducationHubPage({ onNavigate, initialHash }: EducationHubPageProps) {
  const initialTab =
    initialHash === 'tutorials' || initialHash === 'workshops' ? initialHash : 'courses';
  const [activeTab, setActiveTab] = useState<'courses' | 'tutorials' | 'workshops'>(initialTab);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  const [reservedWorkshopIds, setReservedWorkshopIds] = useState<string[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [selectedTutorial, setSelectedTutorial] = useState<TutorialItem | null>(null);

  return (
    <div>
      <PageHeader
        sectionLabel="Education Hub"
        title="Education"
        accentWord="Hub"
        description="Structured multi-week courses, concise video walkthroughs, and live workshops led by Michael Edet."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
          <div
            role="tablist"
            aria-label="Education Hub Sections"
            className="inline-flex rounded-lg bg-[#F4F2EE] p-1"
          >
            {(['courses', 'tutorials', 'workshops'] as const).map((tab) => (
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
            href="/store"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/store');
            }}
            className="text-xs font-semibold text-[#EA580C] hover:text-[#C2410C]"
          >
            Looking for downloadable study kits? Visit Store &rarr;
          </a>
        </div>

        {activeTab === 'courses' && (
          <div id="courses" className="mt-8 grid gap-6 md:grid-cols-3">
            {COURSES.map((course) => {
              const enrolled = enrolledCourseIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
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
                      <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                        {course.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {course.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setEnrolledCourseIds((prev) =>
                            prev.includes(course.id) ? prev : [...prev, course.id]
                          )
                        }
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                          enrolled
                            ? 'border border-emerald-700/30 bg-emerald-50 text-emerald-800'
                            : 'bg-[#141413] text-white hover:bg-[#EA580C]'
                        }`}
                      >
                        {enrolled ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Enrolled</span>
                          </>
                        ) : (
                          <span>Enroll Now</span>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="rounded-lg border border-black/15 px-3.5 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                      >
                        Syllabus
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {activeTab === 'tutorials' && (
          <div id="tutorials" className="mt-8 grid gap-6 md:grid-cols-3">
            {TUTORIALS.map((tut) => (
              <article
                key={tut.id}
                className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
              >
                <div className="relative">
                  <MediaFrame src={tut.image} alt={tut.title} />
                  <button
                    type="button"
                    onClick={() => setSelectedTutorial(tut)}
                    aria-label={`Preview ${tut.title}`}
                    className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141413]/90 text-white hover:bg-[#EA580C]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-medium text-[#EA580C]">{tut.topic}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-mono tabular-nums">{tut.views}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-mono tabular-nums">{tut.duration}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                      {tut.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{tut.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTutorial(tut)}
                    className="mt-6 w-full rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#EA580C]"
                  >
                    Watch Lesson Notes
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'workshops' && (
          <div id="workshops" className="mt-8 grid gap-6 md:grid-cols-3">
            {WORKSHOPS.map((ws) => {
              const reserved = reservedWorkshopIds.includes(ws.id);
              return (
                <article
                  key={ws.id}
                  className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#57534E]">
                      <span className="font-mono font-semibold text-[#EA580C]">
                        {ws.month} {ws.day}
                      </span>
                      <span className="font-mono tabular-nums">{ws.time}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-semibold text-[#141413]">
                      {ws.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{ws.description}</p>
                    <p className="mt-4 font-mono text-xs tabular-nums text-[#57534E]">
                      Host: {ws.instructor} &middot;{' '}
                      {reserved ? `${ws.seatsLeft - 1} seats left` : `${ws.seatsLeft} seats left`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setReservedWorkshopIds((prev) =>
                        prev.includes(ws.id) ? prev : [...prev, ws.id]
                      )
                    }
                    className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                      reserved
                        ? 'border border-emerald-700/30 bg-emerald-50 text-emerald-800'
                        : 'bg-[#EA580C] text-white hover:bg-[#C2410C]'
                    }`}
                  >
                    {reserved ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Seat Registered</span>
                      </>
                    ) : (
                      <span>Register Seat</span>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Course Syllabus Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCourse.title}
        >
          <div className="w-full max-w-lg rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#57534E]">
                  {selectedCourse.level} &middot; {selectedCourse.duration}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#141413]">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close syllabus"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5 border-t border-black/[0.08] pt-4 text-sm text-[#141413]">
              {selectedCourse.modules.map((mod) => (
                <li key={mod} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-lg border border-black/15 px-4 py-2 text-xs font-semibold text-[#141413]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setEnrolledCourseIds((prev) =>
                    prev.includes(selectedCourse.id) ? prev : [...prev, selectedCourse.id]
                  );
                  setSelectedCourse(null);
                }}
                className="rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C]"
              >
                Enroll in Course
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tutorial Lesson Modal */}
      {selectedTutorial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedTutorial.title}
        >
          <div className="w-full max-w-lg rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#EA580C]">
                  {selectedTutorial.topic} &middot; {selectedTutorial.duration}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#141413]">
                  {selectedTutorial.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTutorial(null)}
                aria-label="Close tutorial notes"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {selectedTutorial.summary}
            </p>
            <h4 className="mt-4 text-xs font-semibold text-[#141413]">Key Takeaways</h4>
            <ul className="mt-2 space-y-2 text-sm text-[#44403C]">
              {selectedTutorial.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedTutorial(null)}
                className="rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
