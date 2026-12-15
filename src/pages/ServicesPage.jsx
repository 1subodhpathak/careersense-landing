import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Layers,
  MessageSquareCode,
  PenLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import useHeroTheme from "../hooks/useHeroTheme";

import ResumeImg from "../Assets/Resume.png";
import ATSImg from "../Assets/ATS.png";
import CoverLetterImg from "../Assets/CoverLetter.png";
import SkillCertificationImg from "../Assets/SkillCertification.png";
import InterviewImg from "../Assets/Interview.png";
import LinkedinImg from "../Assets/Linkedin.png";

const HERO_HIGHLIGHTS = [
  "ATS-ready resumes & cover letters",
  "Real-time JD & keyword scoring",
  "Verifiable skill certifications",
  "12-week fellowships & campus tracks",
];

const CORE_TOOLS = [
  {
    title: "AI Resume Builder",
    subtitle: "resume.careersenseai.com",
    description:
      "Build ATS-compliant, recruiter-ready resumes from scratch or import your PDF/DOCX to tailor bullets for target job descriptions.",
    image: ResumeImg,
    icon: FileText,
    chips: ["ATS Templates", "Exact Import", "Free PDF"],
    cta: "Open Resume Builder",
    href: "https://resume.careersenseai.com/",
    external: true,
    accent: "from-cyan-400 to-teal-400",
    buttonClass: "bg-cyan-400 text-slate-950 hover:bg-cyan-300",
    badgeText: "LIVE",
    subLinks: [
      { label: "Resume Examples", href: "https://resume.careersenseai.com/resume-examples" },
      { label: "Resume Guides", href: "https://resume.careersenseai.com/resume-guides" },
    ],
  },
  {
    title: "ATS Score & Keyword Checker",
    subtitle: "ats.careersenseai.com",
    description:
      "Compare your resume directly with any job description to uncover missing keywords, formatting flaws, and role-fit gaps before applying.",
    image: ATSImg,
    icon: FileCheck2,
    chips: ["JD Match", "Keyword Gaps", "Fix Plan"],
    cta: "Check ATS Score",
    href: "https://ats.careersenseai.com/",
    external: true,
    accent: "from-emerald-400 to-teal-400",
    buttonClass: "bg-emerald-500 text-white hover:bg-emerald-400",
    badgeText: "LIVE",
  },
  {
    title: "AI Cover Letter Builder",
    subtitle: "coverletter.careersenseai.com",
    description:
      "Generate personalized, role-aligned cover letters in seconds by combining your resume strengths with company requirements.",
    image: CoverLetterImg,
    icon: PenLine,
    chips: ["Tailored Draft", "Role Match", "Quick Edits"],
    cta: "Create Cover Letter",
    href: "https://coverletter.careersenseai.com/",
    external: true,
    accent: "from-orange-400 to-amber-400",
    buttonClass: "bg-orange-500 text-white hover:bg-orange-400",
    badgeText: "LIVE",
  },
  {
    title: "Verifiable Skill Certification",
    subtitle: "certifi.careersenseai.com",
    description:
      "Validate technical and analytical competencies through AI-proctored assessments and earn cryptographically verifiable certificates.",
    image: SkillCertificationImg,
    icon: ShieldCheck,
    chips: ["Assessments", "Proof of Skill", "Certifi Verify"],
    cta: "Get Free Certification",
    href: "https://certifi.careersenseai.com/",
    external: true,
    accent: "from-blue-400 to-indigo-400",
    buttonClass: "bg-indigo-500 text-white hover:bg-indigo-400",
    badgeText: "LIVE",
  },
  {
    title: "LinkedIn Profile Optimizer",
    subtitle: "Recruiter Search Calibration",
    description:
      "Calibrate your LinkedIn headline, About section, and experience bullets to rank higher in LinkedIn Recruiter keyword searches.",
    image: LinkedinImg,
    icon: BriefcaseBusiness,
    chips: ["Headline AI", "About Rewrite", "Recruiter SEO"],
    cta: "Optimize LinkedIn",
    href: "/linkedin-optimizer",
    external: false,
    accent: "from-sky-400 to-blue-500",
    buttonClass: "bg-sky-500 text-white hover:bg-sky-400",
    badgeText: "LIVE",
  },
  {
    title: "AI Interview Simulator",
    subtitle: "Role-Specific Mock Rounds",
    description:
      "Practice realistic technical and behavioral interview rounds and sharpen your answers with structured AI feedback.",
    image: InterviewImg,
    icon: MessageSquareCode,
    chips: ["Mock Rounds", "AI Feedback", "Confidence"],
    cta: "Open Simulator",
    href: "/interview-simulator",
    external: false,
    accent: "from-violet-400 to-indigo-400",
    buttonClass: "bg-blue-500 text-white hover:bg-blue-400",
    badgeText: "LIVE",
  },
];

const PROGRAMS = [
  {
    eyebrow: "5-Minute Diagnostic",
    title: "Career GPS Readiness Score",
    description:
      "Benchmark your employability across resume quality, ATS alignment, skill proof, and interview readiness—and get a prioritized 3-step roadmap.",
    points: ["Archetype career mapping", "Instant skill & keyword gap audit", "Actionable 3-step roadmap"],
    cta: "Start Career GPS",
    href: "/career-gps",
    icon: Compass,
  },
  {
    eyebrow: "12-Week Immersive Track",
    title: "Data Analyst & Tech Fellowships",
    description:
      "Move from fundamentals to job-ready specialist with SQL, Python, Power BI, production capstones, weekly mentor reviews, and an official offer letter.",
    points: ["4 hands-on industry modules", "Weekly mentor code reviews", "500,000 monthly AI tokens"],
    cta: "Explore Fellowship",
    href: "/fellowships/data-analyst",
    icon: GraduationCap,
  },
  {
    eyebrow: "Colleges & Student Leaders",
    title: "Campus & Partner Solutions",
    description:
      "Equip placement cells and student leaders with batch-wide ATS readiness analytics, cohort skill verification, and 1,000,000 monthly AI tokens.",
    points: ["Placement readiness dashboards", "20 real business assignments", "Official Partner ID & LoR"],
    cta: "Join Partner Program",
    href: "/partner-program",
    icon: Building2,
  },
];

const SERVICE_FAQS = [
  {
    question: "What services does CareerSense offer?",
    answer:
      "CareerSense provides an integrated suite of AI career services including the AI Resume Builder, ATS Score Checker, AI Cover Letter Builder, LinkedIn Profile Optimizer, Career GPS readiness diagnostic, Verifiable Skill Certification, 12-week Fellowships, and Campus Placement Readiness solutions.",
  },
  {
    question: "Are CareerSense services free to start?",
    answer:
      "Yes. Every new account starts on the Free tier with 30,000 one-time AI tokens, access to core AI career tools, a public career profile, and unlimited watermark-free PDF downloads.",
  },
  {
    question: "How do colleges and training institutes use CareerSense?",
    answer:
      "Universities, colleges, and bootcamps use CareerSense for batch-level placement readiness analytics, ATS resume audits, AI mock interviews, verifiable skill certifications, and the Campus Partner Program.",
  },
  {
    question: "Do I need separate accounts for Resume Builder, ATS Checker, and Certifi?",
    answer:
      "No. Your CareerSense account and AI token balance work seamlessly across careersenseai.com and all specialized tools including resume.careersenseai.com, ats.careersenseai.com, coverletter.careersenseai.com, and certifi.careersenseai.com.",
  },
];

export default function ServicesPage() {
  const { heroTheme, toggleHeroTheme } = useHeroTheme();
  const isDark = heroTheme === "dark";

  useEffect(() => {
    document.title = "AI Career Services, Tools & Campus Solutions | CareerSense";
  }, []);

  return (
    <div
      className={`min-h-screen font-sans antialiased selection:bg-[#0EA8B9] selection:text-white transition-colors duration-300 ${
        isDark ? "bg-[#041024] text-white" : "bg-[#f4f8ff] text-slate-950"
      }`}
    >
      <Navbar heroTheme={heroTheme} onToggleHeroTheme={toggleHeroTheme} />

      <main>
        {/* HERO SECTION (Matches PartnerHeroSection & Home HeroSection language) */}
        <section
          className={`relative overflow-hidden border-b py-14 sm:py-18 lg:py-20 transition-colors duration-300 ${
            isDark
              ? "border-white/10 bg-[radial-gradient(circle_at_82%_18%,rgba(14,168,185,0.18),transparent_38%),radial-gradient(circle_at_15%_15%,rgba(37,99,235,0.16),transparent_36%),#041024] text-white"
              : "border-slate-200/80 bg-[linear-gradient(145deg,#eef6ff_0%,#e4f0ff_48%,#f5f9ff_100%)] text-slate-950"
          }`}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0EA8B9]/30 bg-[#0EA8B9]/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0993A3]">
                <span className="h-2 w-2 rounded-full bg-[#0EA8B9] animate-pulse" />
                CareerSense AI Suite &amp; Services
              </div>

              <h1 className="mt-5 text-[34px] font-black leading-[1.08] tracking-tight sm:text-[44px] lg:text-[50px]">
                <span className="block">One AI Career Platform.</span>
                <span className="block bg-gradient-to-r from-[#0EA8B9] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                  Every Service You Need
                </span>
                <span className="block">to Get Hired.</span>
              </h1>

              <p
                className={`mt-5 max-w-xl text-[15px] font-medium leading-7 ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                From ATS-ready resumes, keyword checks, and personalized cover letters to
                verifiable skill certifications, 12-week fellowships, and campus placement
                analytics—all powered by one unified token wallet.
              </p>

              <div className="mt-6 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0EA8B9]" />
                    <span
                      className={`text-xs font-semibold sm:text-sm ${
                        isDark ? "text-slate-200" : "text-slate-800"
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/pricing"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] px-6 text-xs font-extrabold text-white shadow-[0_12px_28px_rgba(14,168,185,0.28)] transition hover:brightness-105 sm:text-sm"
                >
                  Explore Pricing &amp; Plans
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/career-gps"
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-6 text-xs font-extrabold transition sm:text-sm ${
                    isDark
                      ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                      : "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Start Free Career GPS
                </Link>
              </div>
            </div>

            {/* RIGHT FLOATING SUMMARY CARD (Matches PartnerPassCard) */}
            <div
              className={`rounded-[22px] border p-6 shadow-[0_24px_60px_rgba(7,26,56,0.18)] backdrop-blur-md ${
                isDark
                  ? "border-cyan-500/40 bg-[#071A38]/95 text-white"
                  : "border-cyan-200/90 bg-white/95 text-[#071536]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/20 pb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0EA8B9]">
                    Unified Career Ecosystem
                  </p>
                  <p className="mt-1 text-lg font-black tracking-tight">
                    6 AI Tools + Fellowships + Campus
                  </p>
                </div>
                <span className="rounded-md bg-[#DDF7F5] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#087F8A]">
                  30K Free Tokens
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "AI Resume Builder", host: "resume.careersenseai.com", href: "https://resume.careersenseai.com/", ext: true },
                  { label: "ATS Score Checker", host: "ats.careersenseai.com", href: "https://ats.careersenseai.com/", ext: true },
                  { label: "Cover Letter AI", host: "coverletter.careersenseai.com", href: "https://coverletter.careersenseai.com/", ext: true },
                  { label: "Skill Certification", host: "certifi.careersenseai.com", href: "https://certifi.careersenseai.com/", ext: true },
                  { label: "Career GPS Score", host: "/career-gps", href: "/career-gps", ext: false },
                  { label: "Data Analyst Track", host: "/fellowships/data-analyst", href: "/fellowships/data-analyst", ext: false },
                ].map((item) =>
                  item.ext ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`group flex items-center justify-between rounded-xl border p-3 transition ${
                        isDark
                          ? "border-white/10 bg-white/[0.04] hover:border-cyan-400/50"
                          : "border-slate-200 bg-slate-50/80 hover:border-cyan-400"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-extrabold">{item.label}</p>
                        <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                          {item.host}
                        </p>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-[#0EA8B9] opacity-70 group-hover:opacity-100" />
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.href}
                      className={`group flex items-center justify-between rounded-xl border p-3 transition ${
                        isDark
                          ? "border-white/10 bg-white/[0.04] hover:border-cyan-400/50"
                          : "border-slate-200 bg-slate-50/80 hover:border-cyan-400"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-extrabold">{item.label}</p>
                        <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                          {item.host}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0EA8B9] opacity-70 group-hover:opacity-100" />
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* METRICS STRIP */}
        <section className={isDark ? "bg-[#06142C] border-b border-white/10" : "bg-white border-b border-slate-200"}>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              { value: "6+", label: "Integrated AI Career Tools" },
              { value: "100%", label: "ATS-Friendly PDF Exports" },
              { value: "12 Weeks", label: "Mentor-Led Fellowships" },
              { value: "30,000", label: "Free Starting AI Tokens" },
            ].map((m) => (
              <div key={m.label} className="text-center sm:text-left">
                <p className="text-2xl font-black tracking-tight text-[#0EA8B9] sm:text-3xl">
                  {m.value}
                </p>
                <p className={`mt-1 text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CORE AI TOOLS SHOWCASE (Theme-aware: light in light mode, dark navy in dark mode) */}
        <section
          className={`py-16 sm:py-20 transition-colors duration-300 ${
            isDark ? "bg-[#020b1f] text-white" : "bg-[#f4f8ff] text-slate-950"
          }`}
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest ${
                  isDark
                    ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-300"
                    : "border-cyan-200 bg-cyan-50 text-cyan-800"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Core AI Career Services
              </span>
              <h2 className="mt-4 text-[30px] font-black leading-tight tracking-tight sm:text-[38px]">
                Specialized Tools Built for{" "}
                <span className="bg-gradient-to-r from-[#0EA8B9] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                  Every Hiring Stage
                </span>
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed sm:text-base ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Launch any tool with your single CareerSense account—whether you are writing your
                first resume, beating ATS filters, or verifying technical skills.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CORE_TOOLS.map((tool) => (
                <article
                  key={tool.title}
                  className="group relative h-[315px] overflow-hidden rounded-[26px] bg-slate-950 shadow-[0_18px_48px_rgba(15,23,42,0.18)] transition-all duration-500 ease-out sm:h-[330px]"
                >
                  <img
                    src={tool.image}
                    alt={`${tool.title} visual`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-100 group-hover:brightness-110"
                  />

                  <div className="absolute inset-0 rounded-[26px] bg-[linear-gradient(180deg,rgba(2,6,23,0.14),rgba(2,6,23,0.55)_44%,rgba(2,6,23,0.95))]" />
                  <div className="absolute inset-0 rounded-[26px] bg-[radial-gradient(circle_at_30%_16%,rgba(255,255,255,0.18),transparent_34%)]" />

                  <div
                    className={`absolute left-5 top-5 h-1 w-16 rounded-full bg-gradient-to-r ${tool.accent}`}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex justify-end">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-400/18 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-emerald-100 ring-1 ring-emerald-300/25 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]" />
                          {tool.badgeText}
                        </span>
                      </div>

                      <h3 className="mt-8 max-w-[16ch] text-[22px] font-black leading-[1.12] tracking-tight text-white sm:text-[24px]">
                        {tool.title}
                      </h3>

                      <p className="mt-2 max-w-[36ch] text-[12px] font-medium leading-5 text-white/80 sm:text-[13px]">
                        {tool.description}
                      </p>
                    </div>

                    <div>
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {tool.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/80 ring-1 ring-white/10 backdrop-blur-md"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {tool.external ? (
                          <a
                            href={tool.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-extrabold shadow-lg transition-all duration-300 active:scale-95 ${tool.buttonClass}`}
                          >
                            {tool.cta}
                            <ExternalLink
                              size={15}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </a>
                        ) : (
                          <Link
                            to={tool.href}
                            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-extrabold shadow-lg transition-all duration-300 active:scale-95 ${tool.buttonClass}`}
                          >
                            {tool.cta}
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </Link>
                        )}

                        {tool.subLinks?.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold text-white/75 underline decoration-white/30 underline-offset-4 hover:text-cyan-300"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DIAGNOSTICS, FELLOWSHIPS & CAMPUS SOLUTIONS */}
        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-widest text-[#0EA8B9]">
              Programs &amp; Institutional Solutions
            </p>
            <h2 className="mt-2 text-[30px] font-black leading-tight tracking-tight sm:text-[36px]">
              Guided Career Acceleration &amp;{" "}
              <span className="bg-gradient-to-r from-[#0EA8B9] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                Campus Readiness
              </span>
            </h2>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {PROGRAMS.map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.title}
                  className={`flex flex-col justify-between rounded-[22px] border p-7 transition hover:border-[#0EA8B9]/60 ${
                    isDark
                      ? "border-white/10 bg-[#071A38] text-white"
                      : "border-slate-200 bg-white text-slate-950 shadow-[0_12px_32px_rgba(15,23,42,0.05)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#0EA8B9]/12 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0993A3]">
                        {prog.eyebrow}
                      </span>
                      <Icon className="h-5 w-5 text-[#0EA8B9]" />
                    </div>

                    <h3 className="mt-4 text-xl font-black tracking-tight">{prog.title}</h3>
                    <p
                      className={`mt-2 text-xs leading-6 sm:text-[13px] ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {prog.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {prog.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-xs font-semibold">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA8B9]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={prog.href}
                    className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA8B9] to-[#2563EB] px-5 text-xs font-extrabold text-white transition hover:brightness-105"
                  >
                    {prog.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ SECTION (Exact FAQSection.jsx <details> pattern) */}
        <section className="px-5 pb-16 sm:px-6">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="text-[30px] font-black leading-tight tracking-tight sm:text-[34px]">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-blue-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <div className="mt-7 grid items-start gap-3 md:grid-cols-2">
              {SERVICE_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className={`group self-start rounded-[16px] border p-4 shadow-[0_10px_24px_rgba(15,23,42,0.05)] ${
                    isDark
                      ? "border-white/10 bg-[#071A38] text-white"
                      : "border-slate-200 bg-white text-slate-950"
                  }`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-extrabold">
                    {faq.question}
                    <ChevronDown size={16} className="shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p
                    className={`mt-3 text-[13px] leading-6 ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CONVERSION CTA */}
        <section className="px-5 pb-16 sm:px-6">
          <div className="mx-auto max-w-[1320px] rounded-[28px] border border-cyan-400/25 bg-[linear-gradient(135deg,#041024_0%,#082046_60%,#0a2e5c_100%)] p-8 text-white shadow-[0_24px_60px_rgba(2,11,31,0.3)] sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-black uppercase tracking-widest text-cyan-300">
                  Ready to Accelerate Your Career?
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Start Free with 30,000 AI Tokens Across All CareerSense Services
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Compare Free, Student, Intern Fellowship, and Campus Partner plans—or run your
                  5-minute Career GPS diagnostic now.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 text-xs font-black text-slate-950 transition hover:brightness-105"
                >
                  View Pricing &amp; Plans
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/partner-program"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-xs font-extrabold text-white transition hover:bg-white/10"
                >
                  Partner Program
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer heroTheme={heroTheme} />
    </div>
  );
}
