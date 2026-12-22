import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import {
  ShieldAlert,
  ShieldCheck,
  MenuSquare,
  LayoutDashboard,
  GraduationCap,
  Briefcase,
  ExternalLink,
  Loader2,
  X
} from "lucide-react";
import CSLogo from "../Assets/CSlogo.png";
import FellowshipSubmissionsHub from "../components/admin/FellowshipSubmissionsHub";
import PartnerSubmissionsHub from "../components/admin/PartnerSubmissionsHub";
import { ADMIN_EMAILS, SUBMISSIONS_ADMIN_EMAILS } from "../config/adminAccess";

const submissionNavItems = [
  {
    id: "submissions",
    label: "Fellowship Submissions",
    icon: GraduationCap,
    tone: "text-violet-400"
  },
  {
    id: "partner-submissions",
    label: "Partner Submissions",
    icon: Briefcase,
    tone: "text-amber-400"
  }
];

export default function AdminSubmissionsPage() {
  const { user, isLoaded } = useUser();
  const [activeTab, setActiveTab] = useState("partner-submissions");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const userEmail = (
    user?.primaryEmailAddress?.emailAddress ||
    user?.emailAddresses?.[0]?.emailAddress ||
    ""
  )
    .toLowerCase()
    .trim();

  const isSubmissionsAdmin = SUBMISSIONS_ADMIN_EMAILS.includes(userEmail);
  const isFullAdmin = ADMIN_EMAILS.includes(userEmail);

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc] text-slate-800 font-sans">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-teal-600" />
          <p className="text-xs font-bold text-slate-500">
            Verifying reviewer credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!isSubmissionsAdmin) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc] p-6 text-slate-800 font-sans">
        <div className="max-w-md rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert size={28} />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Reviewer Access Restricted
          </h2>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">
            Your account (<span className="text-slate-800 font-mono">{userEmail || "Not logged in"}</span>) is not authorized to access the CareerSense Submissions Review Portal.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/dashboard"
              className="rounded-xl bg-[#0b132b] hover:bg-slate-800 px-5 py-2.5 text-xs font-bold text-white transition"
            >
              Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const username =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Reviewer";
  const userInitials = username.slice(0, 2).toUpperCase();

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] text-slate-800 font-sans">
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Left Sidebar (matches AdminSidebar styling) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[275px] flex-col justify-between border-r border-slate-800/80 bg-[#0b132b] px-4 py-6 text-slate-300 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
          {/* Logo Header */}
          <div className="mb-6 flex items-center justify-between px-2">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={CSLogo} alt="CareerSense" className="h-8 w-auto object-contain" />
              <div>
                <span className="text-sm font-black tracking-tight text-white block leading-none">
                  Career<span className="text-teal-400">Sense</span>
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-amber-400 mt-1 flex items-center gap-1">
                  <ShieldCheck size={10} /> Submissions Hub
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Submissions navigation" className="space-y-4">
            <div role="group" aria-label="Programs" className="space-y-1">
              <div
                aria-hidden="true"
                className="mb-2 px-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400"
              >
                Programs
              </div>
              {submissionNavItems.map(({ id, label, icon: Icon, tone }) => {
                const isSelected = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-current={isSelected ? "page" : undefined}
                    onClick={() => {
                      setActiveTab(id);
                      setIsMobileOpen(false);
                    }}
                    className={`group relative flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                      isSelected
                        ? "border-slate-700/50 bg-[#1c2541] text-teal-400 shadow-xs"
                        : "border-transparent text-slate-400 hover:bg-slate-800/40 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-px h-5 w-0.5 rounded-full bg-teal-400"
                      />
                    )}
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 ${isSelected ? "text-teal-400" : tone}`}
                    />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Navigation Links */}
          <div className="mt-6 space-y-2.5">
            <Link
              to="/dashboard"
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-teal-500/20 bg-teal-500/[0.06] p-3 text-left hover:bg-teal-500/10 transition"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard size={15} className="text-teal-400" />
                <span className="text-xs font-bold text-white">Candidate Dashboard</span>
              </div>
              <ExternalLink size={13} className="text-teal-400" />
            </Link>
          </div>
        </div>

        {/* Bottom Profile User Bar */}
        <div className="mt-4 flex items-center gap-3 border-t border-slate-800 px-2 pt-4">
          {user?.imageUrl ? (
            <img src={user.imageUrl} alt={username} className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-xs font-black text-white">
              {userInitials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold text-white">{username}</div>
            <div className="truncate text-[10px] text-amber-400 font-bold uppercase">
              Submissions Reviewer
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <section className="relative flex flex-1 flex-col overflow-y-auto p-4 sm:p-6 md:p-8 bg-[#f8fafc]">
        {/* Top Header Bar */}
        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200/60 pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <MenuSquare size={20} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  {activeTab === "submissions"
                    ? "Fellowship Submissions Hub"
                    : "Partner Program Submissions Hub"}
                </h1>
                <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold uppercase hidden sm:inline-flex">
                  Live Operations
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                {activeTab === "submissions"
                  ? "Evaluation queue for reviewing milestone capstones, assessing GitHub repos, and publishing verifiable certificate credentials."
                  : "Executive grading and mentor review node for all 20 Partner Program startup milestones and attached evidence."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white border border-slate-200/60 rounded-lg px-3 py-2 flex items-center gap-2.5 shadow-xs">
              <div className="h-7 w-7 rounded-md bg-amber-50 text-amber-500 flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <div className="leading-none">
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  Reviewer
                </div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">{userEmail}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="w-full max-w-7xl mx-auto space-y-6">
          {activeTab === "submissions" && (
            <FellowshipSubmissionsHub adminEmail={userEmail} />
          )}
          {activeTab === "partner-submissions" && (
            <PartnerSubmissionsHub adminEmail={userEmail} />
          )}
        </div>
      </section>
    </div>
  );
}
