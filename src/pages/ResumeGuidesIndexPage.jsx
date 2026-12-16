import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  FileCheck2,
  FileText,
  PenLine,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { RESUME_GUIDES } from '../data/resumeGuideSeo';
import ResumeHubShell from '../components/resumeHub/ResumeHubShell';
import useHeroTheme from '../hooks/useHeroTheme';

const RESUME_BUILDER_ORIGIN = 'https://resume.careersenseai.com';

const primaryButton =
  'group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl ' +
  'bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] ' +
  'px-6 py-3 text-sm font-extrabold text-white ' +
  'shadow-[0_12px_28px_rgba(14,168,185,0.28)] transition-all duration-300 ' +
  'hover:-translate-y-0.5 hover:brightness-105 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2';

const learningSteps = [
  {
    Icon: Target,
    number: '01',
    title: 'Define the target',
    description: 'Clarify the role and evidence that matters.',
  },
  {
    Icon: PenLine,
    number: '02',
    title: 'Write with precision',
    description: 'Turn responsibilities into credible outcomes.',
  },
  {
    Icon: CheckCircle2,
    number: '03',
    title: 'Review for readiness',
    description: 'Check structure, keywords, length, and clarity.',
  },
];

const benefitCards = [
  {
    Icon: FileCheck2,
    label: '01 / STRUCTURE',
    title: 'Get the structure right',
    description:
      'Understand which sections to include and how to present your experience clearly.',
  },
  {
    Icon: Search,
    label: '02 / ATS READINESS',
    title: 'Write for the right role',
    description:
      'Use relevant skills, honest keywords, and job-specific details in your resume.',
  },
  {
    Icon: Sparkles,
    label: '03 / IMPACT',
    title: 'Make every line count',
    description:
      'Communicate achievements, projects, and outcomes with greater precision.',
  },
];

const AccentLabel = ({ Icon, children, light = false }) => (
  <div
    className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${
      light ? 'text-cyan-300' : 'text-[#0EA8B9]'
    }`}
  >
    {Icon ? <Icon size={15} strokeWidth={2.1} /> : null}
    {children}
  </div>
);

const BrandArrow = () => (
  <ArrowRight
    size={17}
    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
  />
);

export default function ResumeGuidesIndexPage() {
  const { heroTheme, toggleHeroTheme } = useHeroTheme();
  const isDark = heroTheme === 'dark';
  const [query, setQuery] = useState('');
  const description =
    'Practical resume writing guides for structure, ATS keywords, skills, projects, fresher objectives, job tailoring, resume length, and applications in India.';

  const filteredGuides = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return RESUME_GUIDES;
    return RESUME_GUIDES.filter((guide) =>
      `${guide.title} ${guide.description}`.toLowerCase().includes(searchTerm)
    );
  }, [query]);

  const secondaryButton = `group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl border px-6 py-3 text-sm font-extrabold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
    isDark
      ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
      : 'border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-slate-50'
  }`;

  return (
    <ResumeHubShell
      title="Resume Writing Guides | CareerSense"
      description={description}
      heroTheme={heroTheme}
      onToggleHeroTheme={toggleHeroTheme}
    >
      {/* Hero: CareerSense light & dark theme */}
      <section
        className={`relative isolate overflow-hidden border-b transition-colors duration-300 ${
          isDark
            ? 'border-white/10 bg-[radial-gradient(circle_at_82%_18%,rgba(14,168,185,0.18),transparent_38%),radial-gradient(circle_at_15%_15%,rgba(37,99,235,0.16),transparent_36%),#041024] text-white'
            : 'border-slate-200/80 bg-[linear-gradient(145deg,#eef6ff_0%,#e4f0ff_48%,#f5f9ff_100%)] text-slate-950'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[size:44px_44px] ${
            isDark
              ? 'bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)]'
              : 'bg-[linear-gradient(rgba(20,56,96,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(20,56,96,0.035)_1px,transparent_1px)]'
          }`}
        />

        <div className="relative z-10 mx-auto grid max-w-[1370px] items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="max-w-[700px]">
            <div
              className={`mb-7 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 ${
                isDark
                  ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                  : 'border-slate-200 bg-white/90 text-blue-800 shadow-[0_14px_40px_rgba(148,163,184,0.22)]'
              }`}
            >
              <BookOpen size={15} className={isDark ? 'text-cyan-300' : 'text-teal-600'} />
              <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                Resume knowledge centre
              </span>
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#0EA8B9]" />
            </div>

            <h1
              className={`max-w-[690px] text-[2.25rem] min-[420px]:text-[2.55rem] sm:text-[3rem] md:text-[3.3rem] lg:text-[3.45rem] xl:text-[3.7rem] font-extrabold leading-[1.05] tracking-[-0.045em] ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              Resume
              <span className="mt-1 block bg-gradient-to-r from-[#0EA8B9] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                writing guides
              </span>
            </h1>
            <p
              className={`mt-6 max-w-[590px] text-[15px] font-medium leading-[1.85] sm:text-[17px] ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#browse-guides" className={primaryButton}>
                Explore writing guides <BrandArrow />
              </a>
              <a href={`${RESUME_BUILDER_ORIGIN}/select`} className={secondaryButton}>
                Build my resume <PenLine size={17} className="text-[#0EA8B9]" />
              </a>
            </div>

            <div
              className={`mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-5 text-xs font-bold ${
                isDark ? 'border-white/10 text-slate-300' : 'border-slate-200/80 text-slate-600'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <BookOpenCheck size={16} className="text-[#0EA8B9]" />
                {RESUME_GUIDES.length} practical guides
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#0EA8B9]" />
                ATS-focused advice
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#0EA8B9]" />
                Actionable checklists
              </span>
            </div>
          </div>

          {/* Editorial playbook card */}
          <div className="relative mx-auto w-full max-w-[545px] lg:ml-auto">
            <div
              className={`absolute -inset-4 rounded-[32px] border sm:-inset-5 ${
                isDark
                  ? 'border-white/10 bg-white/[0.02] shadow-[0_30px_85px_rgba(2,11,31,0.5)]'
                  : 'border-white/80 bg-white/30 shadow-[0_30px_85px_rgba(14,168,185,0.12)]'
              }`}
            />
            <div className="relative overflow-hidden rounded-[26px] border border-cyan-400/25 bg-[linear-gradient(148deg,#041024_0%,#082046_55%,#0a2e5c_100%)] p-5 text-white shadow-[0_30px_70px_rgba(2,11,31,0.3)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.035]"
              />
              <div className="relative flex items-start justify-between gap-4 border-b border-white/15 pb-6">
                <div>
                  <AccentLabel Icon={Sparkles} light>
                    CareerSense advisory
                  </AccentLabel>
                  <h2 className="mt-3 max-w-xs text-[22px] font-black leading-tight tracking-[-0.03em] sm:text-[26px]">
                    Your resume success playbook
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    A practical path to a stronger resume.
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/15 text-cyan-300">
                  <FileText size={22} />
                </span>
              </div>

              <div className="relative mt-5 space-y-3">
                {learningSteps.map(({ Icon, number, title, description: copy }) => (
                  <div
                    key={title}
                    className="group flex items-center gap-4 rounded-[17px] border border-white/[0.12] bg-white/[0.075] p-4 transition-colors hover:bg-white/[0.12]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-extrabold text-white">{title}</div>
                      <p className="mt-1 text-xs leading-5 text-slate-300">{copy}</p>
                    </div>
                    <span className="self-start text-[10px] font-black tracking-[0.12em] text-cyan-300">
                      {number}
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative mt-5 flex items-center justify-between gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-200">
                  <CheckCircle2 size={16} /> Your next step starts here
                </div>
                <a href="#browse-guides" className="group inline-flex items-center gap-1 text-xs font-black text-white hover:text-cyan-300">
                  View guides <BrandArrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact proof/value row */}
      <section className={`border-b transition-colors duration-300 ${isDark ? 'border-white/10 bg-[#06142C]' : 'border-slate-200 bg-white'}`}>
        <div className="mx-auto grid max-w-[1290px] gap-4 px-5 py-8 sm:grid-cols-3 sm:gap-5 sm:px-8 lg:py-10">
          {benefitCards.map(({ Icon, label, title, description: copy }) => (
            <div
              key={title}
              className={`group flex gap-4 rounded-[19px] border p-5 transition-all hover:-translate-y-1 ${
                isDark
                  ? 'border-white/10 bg-[#071A38] hover:border-cyan-400/50'
                  : 'border-slate-200 bg-white shadow-[0_8px_20px_rgba(15,23,42,0.045)] hover:border-cyan-400/60 hover:shadow-md'
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border ${
                  isDark
                    ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                    : 'border-cyan-200 bg-cyan-50 text-cyan-700'
                }`}
              >
                <Icon size={22} />
              </span>
              <div>
                <div className="text-[9px] font-black uppercase tracking-[0.16em] text-[#0EA8B9]">
                  {label}
                </div>
                <h2 className={`mt-1.5 text-[15px] font-black ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {title}
                </h2>
                <p className={`mt-1 text-xs leading-5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Browse guides grid */}
      <section
        id="browse-guides"
        className={`scroll-mt-24 border-b transition-colors duration-300 ${
          isDark
            ? 'border-white/10 bg-[#041024]'
            : 'border-slate-200 bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_100%)]'
        }`}
      >
        <div className="mx-auto max-w-[1290px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[650px]">
              <AccentLabel Icon={BookOpen}>Explore the knowledge library</AccentLabel>
              <h2
                className={`mt-3 text-[clamp(1.9rem,3.2vw,2.9rem)] font-black leading-tight tracking-[-0.04em] ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                Build each section{' '}
                <span className="bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] bg-clip-text text-transparent">
                  with confidence.
                </span>
              </h2>
              <p className={`mt-3 max-w-[580px] text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Explore straightforward, practical guidance for every important resume decision.
              </p>
            </div>
            <div className="w-full max-w-[390px]">
              <label
                htmlFor="resume-guide-search"
                className={`mb-2 block text-[10px] font-extrabold uppercase tracking-[0.13em] ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Search writing guides
              </label>
              <div
                className={`flex min-h-[50px] items-center gap-3 rounded-xl border px-4 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/25 ${
                  isDark
                    ? 'border-white/15 bg-[#071A38] text-white'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <Search size={18} className="shrink-0 text-[#0EA8B9]" />
                <input
                  id="resume-guide-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search ATS, skills, projects..."
                  className={`min-w-0 flex-1 bg-transparent py-3 text-sm outline-none ${
                    isDark ? 'text-white placeholder:text-slate-400' : 'text-slate-900 placeholder:text-slate-400'
                  }`}
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className={`rounded-md p-1 ${
                      isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <X size={16} />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div
            className={`mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <p className={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-600'}`} aria-live="polite">
              Showing <span className={`font-black ${isDark ? 'text-white' : 'text-slate-950'}`}>{filteredGuides.length}</span> of{' '}
              <span className={`font-black ${isDark ? 'text-white' : 'text-slate-950'}`}>{RESUME_GUIDES.length}</span> guides
            </p>
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.13em] text-[#0EA8B9]">
              <CheckCircle2 size={15} /> Curated by CareerSense
            </div>
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredGuides.map((guide) => {
                const originalIndex = RESUME_GUIDES.findIndex((item) => item.path === guide.path);
                return (
                  <a
                    key={guide.path}
                    href={`${RESUME_BUILDER_ORIGIN}${guide.path}`}
                    className={`group relative flex min-h-[255px] flex-col overflow-hidden rounded-[20px] border p-6 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isDark
                        ? 'border-white/10 bg-[#071A38] hover:border-cyan-400/50 hover:shadow-[0_18px_38px_rgba(2,11,31,0.5)]'
                        : 'border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.055)] hover:border-cyan-400/60 hover:shadow-[0_18px_38px_rgba(14,168,185,0.12)]'
                    }`}
                  >
                    <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-[13px] border ${
                          isDark
                            ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                            : 'border-cyan-200 bg-cyan-50 text-cyan-700'
                        }`}
                      >
                        <BookOpen size={20} />
                      </span>
                      <span className="text-[10px] font-black tracking-[0.14em] text-[#0EA8B9]">
                        GUIDE {String(originalIndex + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`mt-5 text-[18px] font-black leading-snug tracking-[-0.02em] ${
                        isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-950 group-hover:text-cyan-700'
                      }`}
                    >
                      {guide.title}
                    </h3>
                    <p className={`mt-3 flex-1 text-[13px] leading-[1.75] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {guide.description}
                    </p>
                    <div
                      className={`mt-6 flex items-center justify-between gap-3 border-t pt-4 ${
                        isDark ? 'border-white/10' : 'border-slate-200'
                      }`}
                    >
                      <span className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Read the guide
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                          isDark
                            ? 'border-white/15 bg-white/5 text-cyan-300 group-hover:border-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-600 group-hover:border-cyan-500 group-hover:bg-gradient-to-r group-hover:from-[#0EA8B9] group-hover:to-[#2563EB] group-hover:text-white'
                        }`}
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div
              className={`rounded-[20px] border border-dashed px-6 py-14 text-center shadow-sm ${
                isDark ? 'border-white/15 bg-[#071A38]' : 'border-slate-300 bg-white'
              }`}
            >
              <Search size={30} className="mx-auto text-[#0EA8B9]" />
              <h3 className={`mt-4 text-lg font-black ${isDark ? 'text-white' : 'text-slate-950'}`}>
                No matching guides found
              </h3>
              <p className={`mx-auto mt-2 max-w-sm text-sm leading-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Try another keyword or view the complete resume writing library.
              </p>
              <button type="button" onClick={() => setQuery('')} className={`mt-5 ${secondaryButton}`}>
                Show all guides <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className={`px-5 py-14 sm:px-8 lg:py-16 ${isDark ? 'bg-[#041024]' : 'bg-white'}`}>
        <div className="relative mx-auto flex max-w-[1290px] flex-col items-start justify-between gap-8 overflow-hidden rounded-[24px] border border-cyan-400/25 bg-[linear-gradient(135deg,#041024_0%,#082046_60%,#0a2e5c_100%)] px-7 py-9 text-white shadow-[0_20px_45px_rgba(2,11,31,0.22)] sm:flex-row sm:items-center sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[36px] border-white/[0.045]" />
          <div className="relative">
            <AccentLabel Icon={Sparkles} light>Put learning into action</AccentLabel>
            <h2 className="mt-2.5 text-2xl font-black tracking-tight sm:text-[29px]">
              Ready to build your next resume?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              Turn what you have learned into a professional, editable resume.
            </p>
          </div>
          <a
            href={`${RESUME_BUILDER_ORIGIN}/select`}
            className="group relative inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start building <BrandArrow />
          </a>
        </div>
      </section>
    </ResumeHubShell>
  );
}
