import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Send,
  Plus,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Users,
  Smartphone,
  Sparkles,
  Code2,
  Image as ImageIcon,
  FileText,
  ExternalLink,
  History,
  Save,
  UploadCloud
} from "lucide-react";

const WHATSAPP_AUDIENCES = [
  ["all", "All platform users"],
  ["free_tier", "Free tier users"],
  ["paid_users", "Paid subscribers"],
  ["csv", "Saved contact CSV"],
  ["manual", "Manual phone list"],
];

const getApiBase = () =>
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "https://server.datasenseai.com";

async function safeParseJson(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return {
      success: false,
      error: `Server returned non-JSON response (HTTP ${res.status}). Make sure the backend is running and has the /careersense/admin/whatsapp routes deployed.`
    };
  }
}

export default function WhatsAppMarketingHub({ candidates = [], adminEmail }) {
  const [statusInfo, setStatusInfo] = useState({
    dryRun: true,
    configured: false,
    baseUrl: "https://apps.powerstext.in",
    phoneNumberIdMasked: ""
  });
  const [templates, setTemplates] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [savedCsvs, setSavedCsvs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Selected / active template state
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [showTemplateForm, setShowTemplateForm] = useState(false);
  const [tplForm, setTplForm] = useState({
    _id: "",
    name: "chetan2026",
    displayName: "Sample Promo / Welcome",
    category: "MARKETING",
    languageCode: "en",
    headerType: "none",
    headerMediaUrl: "",
    headerText: "",
    bodyText: "Hi {{1}}, welcome to CareerSense! Your current plan is {{2}}.",
    footerText: "CareerSense AI",
    defaultBodyParams: ["{{firstName}}", "{{plan}}"],
    hasDynamicUrlButton: false,
    buttonIndex: "0",
    defaultButtonUrlParam: ""
  });
  const [savingTpl, setSavingTpl] = useState(false);

  // Composer state
  const [campaignName, setCampaignName] = useState("");
  const [templateName, setTemplateName] = useState("chetan2026");
  const [languageCode, setLanguageCode] = useState("en");
  const [headerType, setHeaderType] = useState("none");
  const [headerMediaUrl, setHeaderMediaUrl] = useState("");
  const [headerText, setHeaderText] = useState("");
  const [bodyTextPreview, setBodyTextPreview] = useState(
    "Hi {{1}}, welcome to CareerSense! Your current plan is {{2}}."
  );
  const [footerText, setFooterText] = useState("CareerSense AI");
  const [bodyParams, setBodyParams] = useState(["{{firstName}}", "{{plan}}"]);
  const [buttonUrlParam, setButtonUrlParam] = useState("");
  const [buttonIndex, setButtonIndex] = useState("0");

  // Audience state
  const [targetAudience, setTargetAudience] = useState("all");
  const [selectedCsvId, setSelectedCsvId] = useState("");
  const [uploadedCsvName, setUploadedCsvName] = useState("");
  const [csvContacts, setCsvContacts] = useState([]);
  const [csvError, setCsvError] = useState("");
  const [savingCsv, setSavingCsv] = useState(false);
  const [manualPhonesText, setManualPhonesText] = useState("");
  const [audiencePreview, setAudiencePreview] = useState({
    totalCount: 0,
    reachableCount: 0,
    missingPhoneCount: 0
  });

  // Test & Send state
  const [testPhone, setTestPhone] = useState("");
  const [sendingTest, setSendingTest] = useState(false);
  const [sendingCampaign, setSendingCampaign] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [showJsonInspector, setShowJsonInspector] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const apiBase = getApiBase();
    const headers = { "x-admin-email": adminEmail };

    try {
      const [statusRes, tplRes, campRes, csvRes] = await Promise.all([
        fetch(`${apiBase}/careersense/admin/whatsapp/status`, { headers }),
        fetch(`${apiBase}/careersense/admin/whatsapp/templates`, { headers }),
        fetch(`${apiBase}/careersense/admin/whatsapp/campaigns`, { headers }),
        fetch(`${apiBase}/careersense/admin/whatsapp/csvs`, { headers }).catch(() => null)
      ]);

      const statusData = await statusRes.json().catch(() => ({}));
      if (statusData.success) setStatusInfo(statusData);

      const tplData = await tplRes.json().catch(() => ({}));
      if (tplData.success && Array.isArray(tplData.templates)) {
        setTemplates(tplData.templates);
        if (tplData.templates.length > 0 && !selectedTemplateId) {
          applyTemplateToComposer(tplData.templates[0]);
        }
      }

      const campData = await campRes.json().catch(() => ({}));
      if (campData.success) setCampaigns(campData.campaigns || []);

      if (csvRes) {
        const csvData = await csvRes.json().catch(() => ({}));
        if (csvData.success) setSavedCsvs(csvData.csvs || []);
      }
    } catch (err) {
      console.error("Failed to load WhatsApp marketing hub:", err);
    } finally {
      setLoading(false);
    }
  }, [adminEmail, selectedTemplateId]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const applyTemplateToComposer = (tpl) => {
    if (!tpl) return;
    setSelectedTemplateId(tpl._id || "");
    setTemplateName(tpl.name || "");
    setLanguageCode(tpl.languageCode || "en");
    setHeaderType(tpl.headerType || "none");
    setHeaderMediaUrl(tpl.headerMediaUrl || "");
    setHeaderText(tpl.headerText || "");
    setBodyTextPreview(tpl.bodyText || "");
    setFooterText(tpl.footerText || "");
    setBodyParams(
      Array.isArray(tpl.defaultBodyParams) && tpl.defaultBodyParams.length > 0
        ? tpl.defaultBodyParams
        : ["{{firstName}}"]
    );
    setButtonIndex(tpl.buttonIndex || "0");
    setButtonUrlParam(tpl.hasDynamicUrlButton ? tpl.defaultButtonUrlParam || "" : "");
  };

  // Refresh audience reachability preview
  useEffect(() => {
    const apiBase = getApiBase();
    const customPhones = manualPhonesText
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    fetch(`${apiBase}/careersense/admin/whatsapp/audience-preview`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-email": adminEmail
      },
      body: JSON.stringify({
        targetAudience,
        csvId: selectedCsvId,
        csvContacts,
        customPhones
      })
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setAudiencePreview({
            totalCount: d.totalCount || 0,
            reachableCount: d.reachableCount || 0,
            missingPhoneCount: d.missingPhoneCount || 0
          });
        }
      })
      .catch(() => { });
  }, [targetAudience, selectedCsvId, csvContacts, manualPhonesText, adminEmail]);

  const handleCsvFileUpload = (event) => {
    setCsvError("");
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadedCsvName(file.name);
    setSelectedCsvId("");

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = String(e.target?.result || "");
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (lines.length === 0) {
        setCsvError("Uploaded CSV is empty.");
        setCsvContacts([]);
        return;
      }

      const splitRow = (line) =>
        line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, "").trim());

      const firstCols = splitRow(lines[0]).map((h) => h.toLowerCase());
      const hasHeader = firstCols.some((h) =>
        ["phone", "mobile", "whatsapp", "number", "contact", "name", "email"].some((k) =>
          h.includes(k)
        )
      );

      let phoneIdx = firstCols.findIndex((h) =>
        ["phone", "mobile", "whatsapp", "number", "contact"].some((k) => h.includes(k))
      );
      const nameIdx = firstCols.findIndex((h) => h.includes("name"));
      const emailIdx = firstCols.findIndex((h) => h.includes("email"));

      const startRow = hasHeader ? 1 : 0;
      const parsed = [];
      const seen = new Set();

      for (let i = startRow; i < lines.length; i++) {
        const cols = splitRow(lines[i]);
        if (cols.length === 0) continue;

        let rawPhone = phoneIdx >= 0 ? cols[phoneIdx] || "" : "";
        if (!rawPhone) {
          // Auto-detect column containing >= 10 digits
          rawPhone = cols.find((c) => c.replace(/\D/g, "").length >= 10) || "";
        }
        const digits = rawPhone.replace(/\D/g, "");
        if (digits.length < 10) continue;

        if (seen.has(digits)) continue;
        seen.add(digits);

        parsed.push({
          name: nameIdx >= 0 ? cols[nameIdx] || "Candidate" : "Candidate",
          email: emailIdx >= 0 ? cols[emailIdx] || "" : "",
          phone: rawPhone
        });
      }

      if (parsed.length === 0) {
        setCsvError("No valid phone numbers (10+ digits) found in CSV.");
        setCsvContacts([]);
        return;
      }

      setCsvContacts(parsed);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleSaveCsvToRepo = async () => {
    if (csvContacts.length === 0) return;
    setSavingCsv(true);
    try {
      const apiBase = getApiBase();
      const res = await fetch(`${apiBase}/careersense/admin/whatsapp/csvs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-email": adminEmail
        },
        body: JSON.stringify({
          name: uploadedCsvName.replace(/\.csv$/i, "") || `WhatsApp CSV (${csvContacts.length})`,
          originalFileName: uploadedCsvName,
          recipients: csvContacts
        })
      });
      const data = await safeParseJson(res);
      if (data.success && data.csv) {
        setSelectedCsvId(data.csv._id);
        setCsvContacts([]);
        setUploadedCsvName("");
        loadAll();
      } else {
        setCsvError(data.message || data.error || "Failed to save CSV.");
      }
    } finally {
      setSavingCsv(false);
    }
  };

  const handleSaveTemplate = async (e) => {
    e.preventDefault();
    setSavingTpl(true);
    try {
      const apiBase = getApiBase();
      const res = await fetch(`${apiBase}/careersense/admin/whatsapp/templates`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-email": adminEmail
        },
        body: JSON.stringify(tplForm)
      });
      const data = await res.json();
      if (data.success && data.template) {
        setShowTemplateForm(false);
        applyTemplateToComposer(data.template);
        loadAll();
      } else {
        alert(data.message || "Failed to save WhatsApp template.");
      }
    } catch (err) {
      alert("Error saving WhatsApp template.");
    } finally {
      setSavingTpl(false);
    }
  };

  const handleDeleteTemplate = async (id) => {
    if (!id || !window.confirm("Delete this saved WhatsApp template?")) return;
    const apiBase = getApiBase();
    await fetch(`${apiBase}/careersense/admin/whatsapp/templates/${id}`, {
      method: "DELETE",
      headers: { "x-admin-email": adminEmail }
    });
    if (selectedTemplateId === id) setSelectedTemplateId("");
    loadAll();
  };

  const handleTestSend = async () => {
    if (!testPhone.trim()) {
      alert("Enter a phone number (e.g. 919876543210) for test send.");
      return;
    }
    if (!templateName.trim()) {
      alert("Enter a Meta-approved template name.");
      return;
    }

    setSendingTest(true);
    setLastResult(null);
    try {
      const apiBase = getApiBase();
      const res = await fetch(`${apiBase}/careersense/admin/whatsapp/test-send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-email": adminEmail
        },
        body: JSON.stringify({
          to: testPhone.trim(),
          templateName: templateName.trim(),
          languageCode,
          headerType,
          headerMediaUrl,
          headerText,
          bodyParams,
          buttonUrlParam,
          buttonIndex
        })
      });
      const data = await safeParseJson(res);
      setLastResult({ type: "test", ...data });
    } catch (err) {
      setLastResult({ type: "test", success: false, error: err.message });
    } finally {
      setSendingTest(false);
    }
  };

  const handleSendCampaign = async () => {
    if (!templateName.trim()) {
      alert("Enter a Meta-approved template name.");
      return;
    }
    if (!statusInfo.dryRun) {
      const ok = window.confirm(
        `LIVE MODE: This will send real WhatsApp messages to ${audiencePreview.reachableCount} recipients and deduct wallet balance. Continue?`
      );
      if (!ok) return;
    }

    setSendingCampaign(true);
    setLastResult(null);
    try {
      const apiBase = getApiBase();
      const customPhones = manualPhonesText
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(`${apiBase}/careersense/admin/whatsapp/campaigns/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-email": adminEmail
        },
        body: JSON.stringify({
          campaignName: campaignName.trim() || `WhatsApp: ${templateName}`,
          templateName: templateName.trim(),
          languageCode,
          headerType,
          headerMediaUrl,
          headerText,
          bodyParams,
          buttonUrlParam,
          buttonIndex,
          targetAudience,
          csvId: selectedCsvId,
          csvContacts,
          customPhones
        })
      });
      const data = await safeParseJson(res);
      setLastResult({ type: "campaign", ...data });
      if (data.success) loadAll();
    } catch (err) {
      setLastResult({ type: "campaign", success: false, error: err.message });
    } finally {
      setSendingCampaign(false);
    }
  };

  // Render live bubble preview substituting {{1}}, {{2}}...
  const renderedPreviewText = useMemo(() => {
    let txt = bodyTextPreview || "Template body preview...";
    const sampleData = {
      firstName: "Aarav",
      name: "Aarav Sharma",
      email: "aarav@example.com",
      plan: "Partner",
      tokensRemaining: "4,500"
    };
    bodyParams.forEach((param, idx) => {
      const resolved = String(param || "")
        .replace(/\{\{firstName\}\}/gi, sampleData.firstName)
        .replace(/\{\{name\}\}/gi, sampleData.name)
        .replace(/\{\{email\}\}/gi, sampleData.email)
        .replace(/\{\{plan\}\}/gi, sampleData.plan)
        .replace(/\{\{tokensRemaining\}\}/gi, sampleData.tokensRemaining);
      txt = txt.replace(new RegExp(`\\{\\{${idx + 1}\\}\\}`, "g"), resolved || `{{${idx + 1}}}`);
    });
    return txt;
  }, [bodyTextPreview, bodyParams]);

  return (
    <div className="space-y-4 [container-type:inline-size]">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-700 text-white">
            <Send size={20} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">WhatsApp Marketing</h2>
            <p className="mt-1 text-sm text-slate-600">Create, preview, and send campaigns.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadAll}
          disabled={loading}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={15} aria-hidden="true" className={loading ? "animate-spin" : ""} />
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </header>

      <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${statusInfo.dryRun
          ? "border-amber-200 bg-amber-50 text-amber-950"
          : "border-emerald-200 bg-emerald-50 text-emerald-950"
        }`}>
        <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
        <p>
          <strong>{statusInfo.dryRun ? "Simulation mode" : "Live mode"}</strong>
          <span className="ml-2">
            {statusInfo.dryRun
              ? "Test sends and campaigns are logged without sending messages or using wallet balance."
              : "Sends deliver real WhatsApp messages and use wallet balance."}
          </span>
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Reachable phones", audiencePreview.reachableCount, Users, `of ${audiencePreview.totalCount} in the selected audience`],
          ["Campaigns logged", campaigns.length, History, "Live and simulated"],
          ["Saved templates", templates.length, FileText, "Available to select"],
          ["Sender ID", statusInfo.phoneNumberIdMasked || "Unconfigured", Smartphone, "WhatsApp gateway"],
        ].map(([label, value, Icon, detail]) => (
          <div key={label} className="flex min-w-0 flex-wrap items-start gap-3 rounded-2xl border border-emerald-950/10 bg-white p-3 shadow-xs">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-800">
              <Icon size={17} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs font-semibold text-slate-700">{label}</dt>
              <dd className="break-words text-lg font-bold tabular-nums text-slate-950">{value}</dd>
              <dd className="text-xs text-slate-600">{detail}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 items-start gap-4 [@container(min-width:48rem)]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] [@container(min-width:64rem)]:grid-cols-[minmax(0,46fr)_minmax(0,25fr)_minmax(0,29fr)]">
        {/* Left: Composer & Template Registry */}
        <div className="min-w-0 space-y-5">
          {/* Saved Templates Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-950">
                  1. Set up the message
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Choose a saved template or enter a Meta-approved template name.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplateForm((v) => !v)}
                aria-expanded={showTemplateForm}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                <Plus size={14} />
                <span>{showTemplateForm ? "Close form" : "Add saved template"}</span>
              </button>
            </div>

            {showTemplateForm && (
              <form onSubmit={handleSaveTemplate} className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Meta Template Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={tplForm.name}
                      onChange={(e) => setTplForm({ ...tplForm, name: e.target.value })}
                      placeholder="chetan2026"
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Display Label
                    </label>
                    <input
                      type="text"
                      value={tplForm.displayName}
                      onChange={(e) => setTplForm({ ...tplForm, displayName: e.target.value })}
                      placeholder="Welcome Message"
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Language Code
                    </label>
                    <input
                      type="text"
                      value={tplForm.languageCode}
                      onChange={(e) => setTplForm({ ...tplForm, languageCode: e.target.value })}
                      placeholder="en or en_US"
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Body Preview Text * (use {"{{1}}"}, {"{{2}}"} for variables)
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={tplForm.bodyText}
                    onChange={(e) => setTplForm({ ...tplForm, bodyText: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingTpl}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                  >
                    <Save size={13} />
                    <span>{savingTpl ? "Saving..." : "Save Template"}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Template Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 text-xs font-mono font-bold text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Language Code
                </label>
                <input
                  type="text"
                  value={languageCode}
                  onChange={(e) => setLanguageCode(e.target.value)}
                  className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 text-xs font-mono text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Header attachment
                </label>
                <select
                  value={headerType}
                  onChange={(e) => setHeaderType(e.target.value)}
                  className="h-9 w-full rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700"
                >
                  <option value="none">None</option>
                  <option value="image">Image URL</option>
                  <option value="document">Document (PDF) URL</option>
                  <option value="video">Video URL</option>
                </select>
              </div>
            </div>

            {headerType !== "none" && (
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Header Media URL ({headerType})
                </label>
                <input
                  type="url"
                  value={headerMediaUrl}
                  onChange={(e) => setHeaderMediaUrl(e.target.value)}
                  placeholder="https://apps.powerstext.in/m/..."
                  className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-mono"
                />
              </div>
            )}

            {/* Body Variables */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-700">
                  Personalize the message
                </label>
                <button
                  type="button"
                  onClick={() => setBodyParams([...bodyParams, ""])}
                  className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  + Add Variable
                </button>
              </div>

              <p className="text-xs text-slate-600">Match each numbered placeholder in the approved template to a value. The preview uses sample contact details.</p>
              <div className="space-y-2">
                {bodyParams.map((val, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-12 text-center rounded-lg bg-slate-100 py-1.5 text-[11px] font-mono font-bold text-slate-600">
                      {`{{${idx + 1}}}`}
                    </span>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        const next = [...bodyParams];
                        next[idx] = e.target.value;
                        setBodyParams(next);
                      }}
                      placeholder={`Value or {{firstName}}`}
                      className="h-9 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setBodyParams(bodyParams.filter((_, i) => i !== idx))}
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-500">
                <span>Contact fields:</span>
                {["{{firstName}}", "{{name}}", "{{email}}", "{{plan}}", "{{tokensRemaining}}"].map((tag) => (
                  <code key={tag} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-700">
                    {tag}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* Audience & Launch */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-950">2. Choose recipients</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g. Partner Program Launch WA"
                  className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Target Audience
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700"
                >
                  {WHATSAPP_AUDIENCES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
            </div>

            {targetAudience === "csv" && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <select
                    value={selectedCsvId}
                    onChange={(e) => {
                      setSelectedCsvId(e.target.value);
                      if (e.target.value) setCsvContacts([]);
                    }}
                    className="h-9 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                  >
                    <option value="">-- Select a saved CSV --</option>
                    {savedCsvs.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name} ({c.recipients?.length || c.recipientCount || 0} contacts)
                      </option>
                    ))}
                  </select>

                  <label className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-3.5 text-xs font-bold text-emerald-800 cursor-pointer shrink-0">
                    <UploadCloud size={14} />
                    <span>Upload CSV</span>
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={handleCsvFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {csvError && (
                  <p className="text-[11px] font-semibold text-rose-600">{csvError}</p>
                )}

                {csvContacts.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs">
                    <span className="font-semibold text-slate-700">
                      Parsed <strong>{csvContacts.length}</strong> contacts from{" "}
                      <span className="font-mono text-[11px]">{uploadedCsvName}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleSaveCsvToRepo}
                      disabled={savingCsv}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                    >
                      <Save size={12} />
                      <span>{savingCsv ? "Saving..." : "Save CSV"}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {targetAudience === "manual" && (
              <textarea
                rows={2}
                value={manualPhonesText}
                onChange={(e) => setManualPhonesText(e.target.value)}
                placeholder="Enter comma or newline separated numbers, e.g. 919876543210, 918678067291"
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-mono"
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs">
              <span className="font-semibold text-slate-600">
                Numbers ready to send:{" "}
                <strong className="text-emerald-700">{audiencePreview.reachableCount}</strong>
              </span>
              <span className="text-xs text-slate-600">
                {audiencePreview.missingPhoneCount} skipped because the phone number is missing or invalid
              </span>
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-4">
              <h3 className="text-base font-bold text-slate-950">3. Test and send</h3>
              <label htmlFor="whatsapp-test-phone" className="block text-xs font-semibold text-slate-700">
                Test phone number with country code
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  id="whatsapp-test-phone"
                  type="tel"
                  value={testPhone}
                  onChange={(e) => setTestPhone(e.target.value)}
                  placeholder="e.g. 919876543210"
                  className="h-10 min-w-32 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={handleTestSend}
                  disabled={sendingTest}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 text-xs font-bold cursor-pointer"
                >
                  <Smartphone size={14} />
                  <span>{sendingTest ? "Running test…" : statusInfo.dryRun ? "Simulate test" : "Send test message"}</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-700">
                  {statusInfo.dryRun ? "Simulation uses no wallet balance." : "Live sends use wallet balance."}
                </p>
                <button
                  type="button"
                  onClick={handleSendCampaign}
                  disabled={sendingCampaign || audiencePreview.reachableCount === 0}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>
                    {sendingCampaign
                      ? "Running..."
                      : statusInfo.dryRun
                        ? `Simulate Campaign (${audiencePreview.reachableCount})`
                        : `Send Campaign (${audiencePreview.reachableCount})`}
                  </span>
                </button>
              </div>
            </div>

            {lastResult && (
              <div
                role="status"
                className={`rounded-xl border p-3.5 text-xs space-y-2 ${lastResult.success
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                    : "border-rose-200 bg-rose-50 text-rose-900"
                  }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>
                    {lastResult.success
                      ? lastResult.dryRun
                        ? "Simulation complete. No wallet balance used."
                        : lastResult.type === "campaign" ? "Campaign processing complete." : "Test message sent."
                      : lastResult.error || lastResult.message || "The request failed. Check your settings and try again."}
                  </span>
                  {(lastResult.payload || lastResult.samplePayload) && (
                    <button
                      type="button"
                      onClick={() => setShowJsonInspector((v) => !v)}
                      className="inline-flex items-center gap-1 text-[11px] underline cursor-pointer"
                    >
                      <Code2 size={12} />
                      <span>{showJsonInspector ? "Hide request details" : "View request details"}</span>
                    </button>
                  )}
                </div>
                {lastResult.type === "campaign" && lastResult.success && (
                  <div className="text-[11px]">
                    Sent/Simulated: <strong>{lastResult.sentCount}</strong> • Failed:{" "}
                    <strong>{lastResult.failedCount}</strong> • Skipped (No Phone):{" "}
                    <strong>{lastResult.skippedNoPhone}</strong>
                  </div>
                )}
                {showJsonInspector && (lastResult.payload || lastResult.samplePayload) && (
                  <pre className="rounded-lg bg-slate-900 text-emerald-300 p-3 text-[11px] overflow-x-auto">
                    {JSON.stringify(lastResult.payload || lastResult.samplePayload, null, 2)}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live WhatsApp Preview & Campaign History */}
        <div className="min-w-0 space-y-5">
          {/* WhatsApp Bubble Preview */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-950">WhatsApp preview</h3>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                {languageCode}
              </span>
            </div>

            <div className="mx-auto flex h-[27rem] w-full max-w-[18rem] flex-col overflow-hidden rounded-[2rem] border-[5px] border-slate-950 bg-[#efeae2] shadow-md">
              <div className="flex shrink-0 items-center gap-2 border-b border-emerald-950/10 bg-emerald-950 px-3 pb-3 pt-4 text-white">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-700"><Send size={14} aria-hidden="true" /></span>
                <div className="min-w-0"><p className="truncate text-sm font-semibold">CareerSense</p><p className="text-xs text-emerald-100">Business account</p></div>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-3">
                <div className="max-w-sm rounded-2xl rounded-tl-xs bg-white p-4 shadow-xs space-y-2">
                  {headerType === "image" && headerMediaUrl && (
                    <img
                      src={headerMediaUrl}
                      alt="Header preview"
                      className="w-full h-36 object-cover rounded-xl bg-slate-100"
                    />
                  )}
                  {headerType === "document" && headerMediaUrl && (
                    <div className="flex items-center gap-2 rounded-xl bg-slate-100 p-2.5 text-xs font-semibold text-slate-700">
                      <FileText size={16} className="text-rose-600 shrink-0" />
                      <span className="truncate">{headerMediaUrl}</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">
                    {renderedPreviewText}
                  </p>
                  {footerText && (
                    <p className="text-[10px] text-slate-400">{footerText}</p>
                  )}
                  {buttonUrlParam && (
                    <div className="border-t border-slate-100 pt-2 text-center text-xs font-bold text-sky-600 flex items-center justify-center gap-1">
                      <ExternalLink size={12} />
                      <span>Open Link</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
        <aside className="grid min-w-0 gap-4 sm:grid-cols-2 [@container(min-width:48rem)]:col-span-2 [@container(min-width:64rem)]:col-span-1 [@container(min-width:64rem)]:grid-cols-1">
          <section className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-xs">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-950"><Users size={18} className="text-emerald-700" aria-hidden="true" /> Audience filters</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {WHATSAPP_AUDIENCES.map(([value, label]) => (
                <button key={value} type="button" aria-pressed={targetAudience === value}
                  onClick={() => setTargetAudience(value)}
                  className={`rounded-full border px-3 py-2 text-xs font-semibold ${targetAudience === value ? "border-emerald-200 bg-emerald-100 text-emerald-950" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-xs">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-950"><FileText size={18} className="text-emerald-700" aria-hidden="true" /> Template library</h3>
            {templates.length === 0 && <p className="mt-3 text-sm text-slate-600">Add a Meta-approved template to save it here.</p>}
            <ul className="mt-2 max-h-80 divide-y divide-slate-100 overflow-y-auto">
              {templates.map((tpl) => (
                <li key={tpl._id} className="flex items-center gap-2 py-2">
                  <button type="button" aria-pressed={selectedTemplateId === tpl._id}
                    onClick={() => applyTemplateToComposer(tpl)}
                    className={`min-w-0 flex-1 rounded-lg px-2 py-2 text-left text-sm hover:bg-emerald-50 ${selectedTemplateId === tpl._id ? "bg-emerald-50 text-emerald-950" : "text-slate-900"}`}>
                    <span className="block break-words font-semibold">{tpl.displayName || tpl.name}</span>
                    <span className="block text-xs text-slate-600">{tpl.languageCode}{tpl.category ? ` · ${tpl.category.toLowerCase()}` : ""}</span>
                  </button>
                  <button type="button" aria-label={`Delete ${tpl.displayName || tpl.name}`}
                    onClick={() => handleDeleteTemplate(tpl._id)}
                    className="shrink-0 rounded-lg p-3 text-slate-500 hover:bg-rose-50 hover:text-rose-700">
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-xs">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-950"><History size={18} className="text-emerald-700" aria-hidden="true" /> Recent campaigns</h3>
        {campaigns.length === 0 ? (
          <p className="py-6 text-sm text-slate-600">No WhatsApp campaigns run yet.</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200" tabIndex={0} role="region" aria-label="Recent campaign results">
            <table className="w-full min-w-[36rem] text-left text-xs">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  {["Campaign", "Template", "Processed / targeted", "Skipped", "Mode"].map((label) => (
                    <th key={label} scope="col" className="px-3 py-2 font-semibold">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {campaigns.map((campaign) => (
                  <tr key={campaign._id}>
                    <th scope="row" className="px-3 py-3 font-semibold text-slate-950">{campaign.campaignName}</th>
                    <td className="px-3 py-3">{campaign.templateName}</td>
                    <td className="px-3 py-3 tabular-nums">{campaign.sentCount} / {campaign.totalTargets}</td>
                    <td className="px-3 py-3 tabular-nums">{campaign.skippedNoPhone}</td>
                    <td className="px-3 py-3">
                      <span className={`whitespace-nowrap rounded-full px-2 py-1 font-semibold ${campaign.dryRun ? "bg-amber-50 text-amber-900" : "bg-emerald-100 text-emerald-900"}`}>
                        {campaign.dryRun ? "Simulation" : "Live"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
