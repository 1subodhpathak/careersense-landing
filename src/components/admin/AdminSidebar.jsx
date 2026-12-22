import React from "react";
import {
  Users,
  FileCheck2,
  CreditCard,
  BarChart3,
  LayoutDashboard,
  ExternalLink,
  GraduationCap,
  X,
  ShieldCheck,
  Briefcase,
  Mail,
  MessageSquare,
  Clock,
  Tag,
  Activity
} from "lucide-react";
import { Link } from "react-router-dom";
import CSLogo from "../../Assets/CSlogo.png";
import { SUBMISSIONS_ADMIN_EMAILS } from "../../config/adminAccess";

const navGroups = [
  {
    label: "Workspace",
    items: [
      { id: "users-crm", label: "User Directory CRM", icon: Users, tone: "text-teal-400" },
      { id: "resume-extraction", label: "Resume Extraction", icon: FileCheck2, tone: "text-blue-400" },
    ],
  },
  {
    label: "Marketing & Automation",
    items: [
      { id: "email-marketing", label: "Email Marketing", icon: Mail, tone: "text-blue-400" },
      { id: "whatsapp-marketing", label: "WhatsApp Marketing", icon: MessageSquare, tone: "text-teal-400" },
      { id: "automations", label: "Automations & Scheduler", icon: Clock, tone: "text-violet-400" },
    ],
  },
  {
    label: "Analytics",
    items: [
      { id: "analytics", label: "Platform Analytics", icon: BarChart3, tone: "text-violet-400" },
      { id: "visitor-logs", label: "Visitor & Page Logs", icon: Activity, tone: "text-blue-400" },
    ],
  },
  {
    label: "Billing",
    items: [
      { id: "monetization", label: "Financial Ledger", icon: CreditCard, tone: "text-slate-400" },
      { id: "coupons", label: "Coupons & Discounts", icon: Tag, tone: "text-amber-400" },
    ],
  },
];

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen,
  metrics,
  userEmail,
  adminUser
}) {
  const username = adminUser?.fullName || adminUser?.username || userEmail || "Admin User";
  const userInitials = adminUser?.firstName && adminUser?.lastName
    ? `${adminUser.firstName[0]}${adminUser.lastName[0]}`.toUpperCase()
    : username.substring(0, 2).toUpperCase();

  const safeMetrics = metrics || {};

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container (matching candidate dashboard #0b132b theme) */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-slate-900 bg-[#0b132b] p-5 text-slate-300 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-transform duration-300 lg:static lg:translate-x-0 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar admin-sidebar-scroll pr-1.5">
          {/* Brand Header */}
          <div className="mb-6 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src={CSLogo} alt="CareerSense logo" className="h-8 w-auto object-contain" />
              <div className="leading-none">
                <span className="text-[18px] font-black tracking-tight text-white">
                  Career<span className="bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">Sense</span>
                </span>
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-400 mt-1 flex items-center gap-1">
                  <ShieldCheck size={11} className="inline" /> Admin Command
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Admin navigation" className="space-y-4">
            {navGroups.map(({ label, items }) => (
              <div key={label} role="group" aria-label={label} className="space-y-1">
                <div aria-hidden="true" className="mb-2 px-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                  {label}
                </div>
                {items.map(({ id, label: itemLabel, icon: Icon, tone }) => {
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
                      className={`group relative flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-400 ${isSelected
                          ? "border-slate-700/50 bg-[#1c2541] text-teal-400 shadow-xs"
                          : "border-transparent text-slate-400 hover:bg-slate-800/40 hover:text-white"
                        }`}
                    >
                      {isSelected && <span aria-hidden="true" className="absolute -left-px h-5 w-0.5 rounded-full bg-teal-400" />}
                      <Icon size={18} aria-hidden="true" className={`shrink-0 ${isSelected ? "text-teal-400" : tone}`} />
                      <span>{itemLabel}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Quick Metrics Widget Box */}
          <div className="mt-6 rounded-xl border border-slate-800 bg-[#070e1e]/60 p-3.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              <span>Platform Roster</span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#0b132b] p-2 border border-slate-800/80">
                <div className="text-[9px] font-bold text-slate-500 uppercase">Profiles</div>
                <div className="text-sm font-black text-white mt-0.5">{safeMetrics.totalUsers || 0}</div>
              </div>
              <div className="rounded-lg bg-[#0b132b] p-2 border border-slate-800/80">
                <div className="text-[9px] font-bold text-slate-500 uppercase">Paid Users</div>
                <div className="text-sm font-black text-amber-400 mt-0.5">{safeMetrics.paidUsersCount || 0}</div>
              </div>
              <div className="rounded-lg bg-[#0b132b] p-2 border border-slate-800/80">
                <div className="text-[9px] font-bold text-slate-500 uppercase">AI Burners</div>
                <div className="text-sm font-black text-cyan-400 mt-0.5">{safeMetrics.activeTokenBurnersCount || 0}</div>
              </div>
              <div className="rounded-lg bg-[#0b132b] p-2 border border-slate-800/80">
                <div className="text-[9px] font-bold text-slate-500 uppercase">&lt; 5k Tokens</div>
                <div className="text-sm font-black text-rose-400 mt-0.5">{safeMetrics.lowTokenUsersCount || 0}</div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="mt-4 space-y-2.5">
            {SUBMISSIONS_ADMIN_EMAILS.includes((userEmail || "").toLowerCase().trim()) && (
              <Link
                to="/admin-submissions"
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3 text-left hover:bg-amber-500/10 transition"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap size={15} className="text-amber-400" />
                  <span className="text-xs font-bold text-white">Admin Submissions</span>
                </div>
                <ExternalLink size={13} className="text-amber-400" />
              </Link>
            )}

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
          {adminUser?.imageUrl ? (
            <img src={adminUser.imageUrl} alt={username} className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-xs font-black text-white">
              {userInitials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold text-white">{username}</div>
            <div className="truncate text-[10px] text-amber-400 font-bold uppercase">
              Super Admin Access
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
