import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  FileCheck2,
  FileText,
  GraduationCap,
  LayoutTemplate,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { RESUME_EXAMPLE_ROLES } from '../data/resumeExampleSeo';
import ResumeHubShell from '../components/resumeHub/ResumeHubShell';
import useHeroTheme from '../hooks/useHeroTheme';

const RESUME_BUILDER_ORIGIN = 'https://resume.careersenseai.com';

const getHeroTitleParts = (canonical, title) => {
  if (canonical === '/resume-examples') {
    return { before: 'Professional ', accent: 'Resume Examples', after: ' by Job' };
  }
  if (canonical === '/student-resume-examples') {
    return { before: 'Student and Fresher ', accent: 'Resume Examples', after: '' };
  }
  if (canonical === '/resume-templates') {
    return { before: 'Resume ', accent: 'Templates', after: ' for Every Application' };
  }
  return { before: title, accent: '', after: '' };
};

const collections = [
  {
    path: '/resume-examples',
    label: 'By profession',
    copy: 'Role-specific content and skills',
    count: '30 examples',
    Icon: UsersRound,
  },
  {
    path: '/student-resume-examples',
    label: 'Students & freshers',
    copy: 'Campus, internship and placement formats',
    count: '15 examples',
    Icon: GraduationCap,
  },
  {
    path: '/resume-templates',
    label: 'By format',
    copy: 'ATS, one-page, modern and academic',
    count: '5 formats',
    Icon: LayoutTemplate,
  },
];

const highlights = [
  {
    Icon: FileCheck2,
    title: 'Role-specific content',
    copy: 'Examples use skills and experience suited to each profession.',
  },
  {
    Icon: Sparkles,
    title: 'Editable templates',
    copy: 'Start with the shown layout and customize every section.',
  },
  {
    Icon: Search,
    title: 'ATS-ready guidance',
    copy: 'Write clear job titles, keywords, and measurable achievements.',
  },
];

const ResumeExamplesIndexPage = ({
  onStart = () => window.location.assign(`${RESUME_BUILDER_ORIGIN}/select`),
  examples = RESUME_EXAMPLE_ROLES,
  title = 'Professional Resume Examples by Job',
  description =
    'Explore professional resume examples by job, including doctor, actor, SQL developer, data analyst, teacher, accountant, and more.',
  eyebrow = 'Resume library',
  canonical = '/resume-examples',
}) => {
  const { heroTheme, toggleHeroTheme } = useHeroTheme();
  const isDark = heroTheme === 'dark';
  const heroTitle = getHeroTitleParts(canonical, title);

  const itemLabel =
    canonical === '/resume-templates'
      ? 'Resume template'
      : canonical === '/student-resume-examples'
        ? 'Student resume'
        : 'Resume example';

  return (
    <ResumeHubShell
      title={`${title} | CareerSense`}
      description={description}
      heroTheme={heroTheme}
      onToggleHeroTheme={toggleHeroTheme}
    >
      {/* HERO — CareerSense light & dark theme */}
      <section
        className={`relative isolate overflow-hidden border-b transition-colors duration-300 ${
          isDark
            ? 'border-white/10 bg-[radial-gradient(circle_at_82%_18%,rgba(14,168,185,0.18),transparent_38%),radial-gradient(circle_at_15%_15%,rgba(37,99,235,0.16),transparent_36%),#041024] text-white'
            : 'border-slate-200/80 bg-[linear-gradient(145deg,#eef6ff_0%,#e4f0ff_48%,#f5f9ff_100%)] text-slate-950'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 bg-[size:48px_48px] ${
            isDark
              ? 'bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)]'
              : 'bg-[linear-gradient(rgba(20,56,96,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(20,56,96,0.035)_1px,transparent_1px)]'
          }`}
        />

        <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[660px] lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-16 lg:px-10 lg:py-24">
          <div className="min-w-0">
            <div
              className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] ${
                isDark
                  ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                  : 'border-slate-200 bg-white/90 text-blue-800 shadow-[0_14px_40px_rgba(148,163,184,0.22)]'
              }`}
            >
              <Sparkles size={14} className={isDark ? 'text-cyan-300' : 'text-teal-600'} />
              {eyebrow}
            </div>

            <h1
              className={`mt-7 max-w-[780px] text-[2.25rem] min-[420px]:text-[2.55rem] sm:text-[3rem] md:text-[3.3rem] lg:text-[3.45rem] xl:text-[3.7rem] font-extrabold leading-[1.04] tracking-[-0.045em] ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {heroTitle.before}
              {heroTitle.accent && (
                <span className="bg-gradient-to-r from-[#0EA8B9] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                  {heroTitle.accent}
                </span>
              )}
              {heroTitle.after}
            </h1>

            <p
              className={`mt-6 max-w-[640px] text-[15px] font-medium leading-[1.85] sm:text-[17px] ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex min-h-[54px] items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] px-7 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(14,168,185,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2"
              >
                Build my resume
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="#browse-resumes"
                className={`group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-2xl border px-7 text-sm font-extrabold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
                  isDark
                    ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                    : 'border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-slate-50'
                }`}
              >
                Browse examples
                <Search
                  size={17}
                  className={`transition-transform group-hover:scale-110 ${
                    isDark ? 'text-cyan-300' : 'text-cyan-600'
                  }`}
                />
              </a>
            </div>

            <div
              className={`mt-10 grid max-w-[610px] gap-3 border-t pt-6 sm:grid-cols-3 sm:gap-4 ${
                isDark ? 'border-white/10' : 'border-slate-200/80'
              }`}
            >
              {[
                [ShieldCheck, 'ATS-friendly guidance'],
                [BadgeCheck, 'Profession-specific'],
                [CheckCircle2, 'Ready to customize'],
              ].map(([Icon, label]) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 text-[11px] font-extrabold ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      isDark
                        ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                        : 'border-cyan-200 bg-cyan-50 text-cyan-700'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* COLLECTION PICKER — stays on careersenseai.com */}
          <div className="relative mx-auto w-full max-w-[570px]">
            <div
              aria-hidden="true"
              className={`absolute -inset-3 rounded-[2.2rem] border sm:-inset-5 ${
                isDark
                  ? 'border-white/10 bg-white/[0.02] shadow-[0_24px_80px_rgba(2,11,31,0.5)]'
                  : 'border-white/60 bg-white/35 shadow-[0_24px_80px_rgba(14,168,185,0.1)]'
              }`}
            />
            <div
              className={`relative overflow-hidden rounded-[1.7rem] border backdrop-blur-xl ${
                isDark
                  ? 'border-cyan-500/35 bg-[#071A38]/95 shadow-[0_30px_70px_rgba(2,11,31,0.55)]'
                  : 'border-cyan-200/90 bg-white/95 shadow-[0_30px_70px_rgba(7,26,56,0.14)]'
              }`}
            >
              <div
                className={`flex items-center justify-between gap-4 border-b px-5 py-5 sm:px-7 sm:py-6 ${
                  isDark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-200/80 bg-slate-50/70'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0EA8B9] to-[#2563EB] text-white shadow-[0_8px_16px_rgba(14,168,185,0.25)]">
                    <FileText size={21} />
                  </span>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.17em] text-[#0EA8B9]">
                      CareerSense library
                    </div>
                    <div
                      className={`mt-1 text-base font-black tracking-tight sm:text-lg ${
                        isDark ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      Choose your starting point
                    </div>
                  </div>
                </div>
                <span
                  className={`hidden shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] sm:inline-flex ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-cyan-300'
                      : 'border-cyan-200 bg-cyan-50 text-cyan-800'
                  }`}
                >
                  Explore
                </span>
              </div>

              <div className="space-y-3 p-4 sm:p-6">
                {collections.map(({ path, label, copy, count, Icon }) => {
                  const active = canonical === path;
                  return (
                    <a
                      key={path}
                      href={path}
                      aria-current={active ? 'page' : undefined}
                      className={`group flex min-h-[105px] items-center gap-3 rounded-2xl border p-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:gap-4 sm:p-5 ${
                        active
                          ? isDark
                            ? 'border-cyan-400/60 bg-cyan-500/10 shadow-[0_8px_22px_rgba(14,168,185,0.16)]'
                            : 'border-cyan-400 bg-cyan-50/70 shadow-[0_8px_22px_rgba(14,168,185,0.12)]'
                          : isDark
                            ? 'border-white/10 bg-white/[0.04] hover:-translate-y-0.5 hover:border-cyan-400/40'
                            : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-md'
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                          active
                            ? isDark
                              ? 'border-cyan-400/40 bg-cyan-400/20 text-cyan-200'
                              : 'border-cyan-300 bg-cyan-100 text-cyan-800'
                            : isDark
                              ? 'border-white/10 bg-white/5 text-cyan-300'
                              : 'border-slate-200 bg-slate-50 text-blue-700'
                        }`}
                      >
                        <Icon size={21} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[14px] font-black sm:text-[15px] ${
                            isDark ? 'text-white' : 'text-slate-950'
                          }`}
                        >
                          {label}
                        </div>
                        <p className={`mt-1 text-xs leading-5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {copy}
                        </p>
                      </div>
                      <span className="flex shrink-0 flex-col items-end gap-2">
                        <ArrowUpRight
                          size={17}
                          className="text-[#0EA8B9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        <span
                          className={`hidden whitespace-nowrap text-[10px] font-black uppercase tracking-[0.08em] sm:inline ${
                            isDark ? 'text-cyan-300' : 'text-cyan-700'
                          }`}
                        >
                          {count}
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
              <div
                className={`flex items-center justify-between gap-4 border-t px-5 py-4 sm:px-6 ${
                  isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200/80 bg-slate-50/70'
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-xs font-bold ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  <CheckCircle2 size={15} className="text-[#0EA8B9]" />
                  Find the format for your next opportunity
                </div>
                <Sparkles size={17} className="shrink-0 text-[#0EA8B9]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS & BROWSE GRID */}
      <section
        id="browse-resumes"
        className={`relative scroll-mt-24 overflow-hidden border-b transition-colors duration-300 ${
          isDark
            ? 'border-white/10 bg-[#041024]'
            : 'border-slate-200 bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_64%)]'
        }`}
      >
        <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map(({ Icon, title: highlightTitle, copy }, index) => (
              <article
                key={highlightTitle}
                className={`group rounded-[1.35rem] border p-6 transition duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'border-white/10 bg-[#071A38] hover:border-cyan-400/50'
                    : 'border-slate-200 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.05)] hover:border-cyan-400/60 hover:shadow-lg'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
                        : 'border-cyan-200 bg-cyan-50 text-cyan-700'
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <span
                    className={`text-[10px] font-black tracking-[0.18em] ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>
                <h2
                  className={`mt-5 text-[16px] font-black tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {highlightTitle}
                </h2>
                <p
                  className={`mt-2 max-w-[32ch] text-[13px] leading-6 ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {copy}
                </p>
              </article>
            ))}
          </div>

          <div
            className={`mt-16 flex flex-col justify-between gap-5 border-b pb-7 sm:flex-row sm:items-end ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.23em] text-[#0EA8B9]">
                Explore the collection
              </div>
              <h2
                className={`mt-3 max-w-[700px] text-[clamp(1.85rem,3vw,2.7rem)] font-black leading-tight tracking-[-0.045em] ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                Find your next{' '}
                <span className="bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] bg-clip-text text-transparent">
                  resume starting point
                </span>
              </h2>
              <p className={`mt-3 text-sm leading-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Browse the available examples and open any role to see its resume and writing guidance.
              </p>
            </div>
            <span
              className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-black ${
                isDark
                  ? 'border-white/15 bg-white/5 text-cyan-300'
                  : 'border-slate-200 bg-white text-slate-800 shadow-sm'
              }`}
            >
              <FileCheck2 size={16} className="text-[#0EA8B9]" />
              {examples.length} {examples.length === 1 ? 'option' : 'options'} available
            </span>
          </div>

          {examples.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {examples.map((example, index) => (
                <a
                  key={example.path}
                  href={`${RESUME_BUILDER_ORIGIN}${example.path}`}
                  className={`group relative flex min-h-[174px] flex-col justify-between overflow-hidden rounded-[1.35rem] border p-6 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
                    isDark
                      ? 'border-white/10 bg-[#071A38] hover:border-cyan-400/50 hover:shadow-[0_18px_36px_rgba(2,11,31,0.5)]'
                      : 'border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)] hover:border-cyan-400/60 hover:shadow-[0_18px_36px_rgba(14,168,185,0.12)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isDark
                          ? 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-500/20'
                          : 'border-cyan-200 bg-cyan-50 text-cyan-700 group-hover:bg-cyan-100'
                      }`}
                    >
                      <FileText size={20} />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isDark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0EA8B9]">
                        {itemLabel}
                      </p>
                      <h3
                        className={`mt-1.5 text-[18px] font-black leading-snug tracking-tight sm:text-[19px] ${
                          isDark ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {example.role}
                      </h3>
                      <p className={`mt-2 text-xs leading-5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Skills, experience and template
                      </p>
                    </div>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isDark
                          ? 'border-white/15 bg-white/5 text-cyan-300 group-hover:border-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-600 group-hover:border-cyan-500 group-hover:bg-gradient-to-r group-hover:from-[#0EA8B9] group-hover:to-[#2563EB] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div
              className={`mt-7 rounded-2xl border p-10 text-center text-sm font-semibold ${
                isDark
                  ? 'border-white/10 bg-[#071A38] text-slate-300'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              No resume examples are available in this collection yet.
            </div>
          )}

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-cyan-400/25 bg-[linear-gradient(135deg,#041024_0%,#082046_60%,#0a2e5c_100%)] p-7 shadow-[0_18px_40px_rgba(2,11,31,0.22)] sm:flex-row sm:items-center sm:p-9">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
                Your next opportunity starts here
              </div>
              <h2 className="mt-2 text-xl font-black tracking-tight text-white sm:text-2xl">
                Ready to create your own resume?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                Use a professional starting point and personalize your experience for the role you want.
              </p>
            </div>
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex min-h-[49px] shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 text-sm font-black text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Start building <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </ResumeHubShell>
  );
};

export default ResumeExamplesIndexPage;
