import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Activity,
  Users,
  Globe,
  Clock,
  Search,
  RefreshCw,
  Loader2,
  Download,
  ExternalLink,
  Layers
} from "lucide-react";

const SITE_LABELS = {
  all: { label: "All Sites", badgeClass: "bg-slate-100 text-slate-700 border-slate-200" },
  careersense: { label: "CareerSense", badgeClass: "bg-teal-50 text-teal-700 border-teal-200" },
  ats: { label: "ATS Checker", badgeClass: "bg-blue-50 text-blue-700 border-blue-200" },
  coverletter: { label: "Cover Letter", badgeClass: "bg-purple-50 text-purple-700 border-purple-200" },
  resumebuilder: { label: "Resume Builder", badgeClass: "bg-amber-50 text-amber-700 border-amber-200" },
  certifi: { label: "Certifi", badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200" }
};

const PAGE_NAMES = {
  "/admin": "Admin Dashboard",
  "/dashboard": "Candidate Dashboard",
  "/career-gps": "Career GPS",
  "/linkedin-optimizer": "LinkedIn Optimizer",
  "/cart": "Cart",
  "/checkout": "Checkout",
  "/pricing": "Pricing",
  "/fellowships/apply": "Fellowship Application",
  "/partner-program/apply": "Partner Program Application",
};

function pageName({ site, path, pageTitle }) {
  if (!path) return pageTitle || "Unknown page";
  const [pathname, query] = path.split("#", 1)[0].split("?");
  const route = pathname.replace(/\/+$/, "") || "/";
  const readable = (slug) => slug.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

  if (route === "/") return site === "careersense" ? "Home" : SITE_LABELS[site]?.label || "Home";
  if (route === "/dashboard") {
    const tab = new URLSearchParams(query).get("tab")?.trim();
    if (tab) return `Dashboard · ${tab}`;
  }
  if (PAGE_NAMES[route]) return PAGE_NAMES[route];

  const fellowship = route.match(/^\/fellowships\/([^/]+)(\/apply)?$/);
  if (fellowship) {
    const program = fellowship[1] === "ui-ux-design" ? "UI/UX Design" : readable(fellowship[1]);
    return `${program} Fellowship${fellowship[2] ? " Application" : ""}`;
  }
  if (/^\/(u|public-profile)\//.test(route)) return "Public Profile";
  return pageTitle?.trim() || readable(route.split("/").filter(Boolean).at(-1) || "Page");
}

export default function VisitorLogsHub({ adminEmail = "" }) {
  const [visits, setVisits] = useState([]);
  const [summary, setSummary] = useState({
    totalVisits: 0,
    uniqueUsers: 0,
    bySite: { careersense: 0, ats: 0, coverletter: 0, resumebuilder: 0, certifi: 0 },
    topPages: [],
    userJourneys: []
  });
  const [loading, setLoading] = useState(true);

  // Filters
  const [siteFilter, setSiteFilter] = useState("all");
  const [daysFilter, setDaysFilter] = useState("7");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("journeys"); // 'journeys' | 'feed'

  const apiBase =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_BACKEND_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    "https://server.datasenseai.com";

  const fetchLogs = useCallback(async () => {
    if (!adminEmail) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({
        site: siteFilter,
        days: daysFilter,
        limit: "300"
      });
      if (searchQuery.trim()) {
        params.set("search", searchQuery.trim());
      }
      const res = await fetch(`${apiBase}/careersense/admin/page-visits?${params.toString()}`, {
        headers: { "x-admin-email": adminEmail }
      });
      const data = await res.json();
      if (data.success) {
        setVisits(data.visits || []);
        if (data.summary) setSummary(data.summary);
      }
    } catch (err) {
      console.error("[VisitorLogsHub] Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [apiBase, adminEmail, siteFilter, daysFilter, searchQuery]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchLogs();
    }, 200);
    return () => clearTimeout(t);
  }, [fetchLogs]);

  const topSiteEntry = useMemo(() => {
    const entries = Object.entries(summary.bySite || {});
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0] || ["careersense", 0];
  }, [summary.bySite]);

  const topPageEntry = summary.topPages?.[0] || null;

  const handleExportJourneysCsv = () => {
    const journeys = summary.userJourneys || [];
    if (journeys.length === 0) return;

    const escapeCsv = (val) => `"${String(val || "").replace(/"/g, '""')}"`;
    const lines = ["Name,Email,Total Visits,Sites Visited,Last Visited,Recent Pages"];
    journeys.forEach((u) => {
      const sitesStr = (u.sitesVisited || []).map((s) => SITE_LABELS[s]?.label || s).join(" | ");
      const pagesStr = (u.recentPages || [])
        .slice(0, 10)
        .map((p) => `[${SITE_LABELS[p.site]?.label || p.site}] ${p.path}`)
        .join(" -> ");
      lines.push(
        [
          escapeCsv(u.userName || "Candidate"),
          escapeCsv(u.userEmail || u.clerkUserId),
          escapeCsv(u.totalVisits),
          escapeCsv(sitesStr),
          escapeCsv(new Date(u.lastVisitedAt).toLocaleString("en-IN")),
          escapeCsv(pagesStr)
        ].join(",")
      );
    });

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `careersense-visitor-journeys-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Total Page Visits</span>
            <Activity size={15} className="text-teal-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-slate-900">
            {(summary.totalVisits || 0).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Logged-in users across 5 sites</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Unique Visitors</span>
            <Users size={15} className="text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-slate-900">
            {(summary.uniqueUsers || 0).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Registered accounts tracked</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Most Active Site</span>
            <Globe size={15} className="text-purple-600" />
          </div>
          <div className="mt-2 text-xl font-black text-slate-900 truncate">
            {SITE_LABELS[topSiteEntry[0]]?.label || topSiteEntry[0]}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">{topSiteEntry[1]} visits</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Top Visited Page</span>
            <Layers size={15} className="text-amber-600" />
          </div>
          <div className="mt-2 text-base font-black text-slate-900 truncate" title={topPageEntry?.path || "-"}>
            {topPageEntry ? pageName(topPageEntry) : "—"}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {topPageEntry ? `${SITE_LABELS[topPageEntry.site]?.label || topPageEntry.site} • ${topPageEntry.visits} visits` : "No visits yet"}
          </div>
        </div>
      </div>

      {/* Filters & Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        {/* Site Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.entries(SITE_LABELS).map(([key, cfg]) => {
              const count = key === "all" ? summary.totalVisits : (summary.bySite?.[key] || 0);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSiteFilter(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${siteFilter === key
                      ? "bg-[#0b132b] text-teal-300 shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                >
                  {cfg.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: "1", label: "24h" },
              { id: "7", label: "7 Days" },
              { id: "30", label: "30 Days" },
              { id: "all", label: "All Time" }
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDaysFilter(d.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${daysFilter === d.id
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search, View Switcher & Export */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by user name, email, or page path..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/70">
              <button
                type="button"
                onClick={() => setViewMode("journeys")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${viewMode === "journeys" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500 hover:text-slate-800"
                  }`}
              >
                User Journeys ({summary.userJourneys?.length || 0})
              </button>
              <button
                type="button"
                onClick={() => setViewMode("feed")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${viewMode === "feed" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500 hover:text-slate-800"
                  }`}
              >
                Live Visit Feed ({visits.length})
              </button>
            </div>

            <button
              type="button"
              onClick={fetchLogs}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleExportJourneysCsv}
              disabled={(summary.userJourneys || []).length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b132b] hover:bg-slate-800 text-teal-300 text-xs font-bold transition cursor-pointer disabled:opacity-40"
            >
              <Download size={13} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Pages Summary */}
      {summary.topPages?.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <h3 className="px-4 py-3 text-sm font-bold text-slate-900">Most visited pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-2">Page</th>
                  <th scope="col" className="px-4 py-2">Site</th>
                  <th scope="col" className="px-4 py-2 text-right">Visits</th>
                  <th scope="col" className="px-4 py-2 text-right">Unique users</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summary.topPages.map((p, idx) => {
                  const cfg = SITE_LABELS[p.site] || SITE_LABELS.all;
                  return (
                    <tr key={`${p.site}-${p.path}-${idx}`}>
                      <th scope="row" title={p.path} className="break-words px-4 py-2.5 font-semibold text-slate-900">{pageName(p)}</th>
                      <td className="px-4 py-2.5 text-slate-600">{cfg.label}</td>
                      <td className="px-4 py-2.5 text-right font-semibold tabular-nums">{p.visits}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-slate-600">{p.uniqueUsers}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Main Content Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            <Loader2 size={20} className="mx-auto animate-spin text-teal-600 mb-2" />
            Loading cross-site visitor logs...
          </div>
        ) : viewMode === "journeys" ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Registered Candidate</th>
                  <th className="py-3 px-4">Sites Visited</th>
                  <th className="py-3 px-4 text-center">Visits</th>
                  <th className="py-3 px-4">Recent Pages Visited</th>
                  <th className="py-3 px-4">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {(summary.userJourneys || []).length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">
                      No registered user page visits recorded for this filter yet.
                    </td>
                  </tr>
                ) : (
                  summary.userJourneys.map((u) => (
                    <tr key={u.clerkUserId} className="hover:bg-slate-50/80 transition align-top">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{u.userName || "Candidate"}</div>
                        <div className="text-[11px] text-slate-500">{u.userEmail || u.clerkUserId}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {(u.sitesVisited || []).map((s) => {
                            const cfg = SITE_LABELS[s] || SITE_LABELS.all;
                            return (
                              <span
                                key={s}
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.badgeClass}`}
                              >
                                {cfg.label}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center font-black text-slate-800">{u.totalVisits}</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1.5 max-w-xl">
                          {(u.recentPages || []).slice(0, 8).map((pg, idx) => {
                            const cfg = SITE_LABELS[pg.site] || SITE_LABELS.all;
                            return (
                              <span
                                key={`${pg.site}-${pg.path}-${idx}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px]"
                                title={`${pg.path} · ${new Date(pg.visitedAt).toLocaleString("en-IN")}`}
                              >
                                {(u.sitesVisited || []).length > 1 && <span className={`font-semibold text-[10px] ${cfg.badgeClass} px-1.5 rounded`}>
                                  {cfg.label}
                                </span>}
                                <span className="break-words text-slate-700">{pageName(pg)}</span>
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[11px] text-slate-500 whitespace-nowrap">
                        {new Date(u.lastVisitedAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Site</th>
                  <th className="py-3 px-4">Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {visits.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-slate-400">
                      No page visits recorded for this filter yet.
                    </td>
                  </tr>
                ) : (
                  visits.map((v) => {
                    const cfg = SITE_LABELS[v.site] || SITE_LABELS.all;
                    return (
                      <tr key={v._id} className="hover:bg-slate-50/80 transition">
                        <td className="py-2.5 px-4 text-[11px] text-slate-500 whitespace-nowrap">
                          {new Date(v.visitedAt).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit"
                          })}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="font-bold text-slate-900">{v.userName || "Candidate"}</div>
                          <div className="text-[11px] text-slate-500">{v.userEmail || v.clerkUserId}</div>
                        </td>
                        <td className="py-2.5 px-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cfg.badgeClass}`}>
                            {cfg.label}
                          </span>
                        </td>
                        <td title={v.path} className="py-2.5 px-4 font-medium text-slate-800">
                          {v.fullUrl ? (
                            <a
                              href={v.fullUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-teal-700 hover:underline"
                            >
                              <span className="break-words">{pageName(v)}</span>
                              <ExternalLink size={11} />
                            </a>
                          ) : (
                            pageName(v)
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
