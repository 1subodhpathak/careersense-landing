import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  MessageSquare,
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
      .catch(() => {});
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
    <div className="space-y-6">
      {/* Safety / Dry-Run Banner */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border px-5 py-4 ${
          statusInfo.dryRun
            ? "border-amber-200 bg-amber-50/70 text-amber-950"
            : "border-emerald-200 bg-emerald-50/70 text-emerald-950"
        }`}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck
            size={20}
            className={statusInfo.dryRun ? "text-amber-600 mt-0.5 shrink-0" : "text-emerald-600 mt-0.5 shrink-0"}
          />
          <div>
            <div className="text-xs font-black uppercase tracking-wider">
              {statusInfo.dryRun
                ? "Simulation / Dry-Run Mode Active (₹0 Wallet Balance Spent)"
                : "Live WhatsApp Delivery Active (PowersText V3)"}
            </div>
            <p className="text-xs opacity-80 mt-0.5">
              {statusInfo.dryRun
                ? "All test sends and campaigns validate phone numbers, build exact Meta v3 payloads, and log results without hitting the paid PowersText endpoint. Set WHATSAPP_DRY_RUN=false in server .env when ready for live sends."
                : `Connected to ${statusInfo.baseUrl} (Phone ID: ${statusInfo.phoneNumberIdMasked || "Not set"}).`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={loadAll}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 cursor-pointer shrink-0"
        >
          <RefreshCw size={13} className={loading ? "animate-spin text-emerald-600" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Saved Templates</span>
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <FileText size={16} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-slate-900">{templates.length}</div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Reachable Phones</span>
            <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
              <Smartphone size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{audiencePreview.reachableCount}</span>
            <span className="text-[11px] text-slate-400">of {audiencePreview.totalCount}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Campaigns Logged</span>
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <History size={16} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-slate-900">{campaigns.length}</div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">API Gateway</span>
            <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
              <MessageSquare size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm font-black text-slate-900">
              {statusInfo.dryRun ? "DRY-RUN" : "LIVE"}
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {statusInfo.phoneNumberIdMasked || "Unconfigured"}
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Composer & Template Registry */}
        <div className="lg:col-span-7 space-y-5">
          {/* Saved Templates Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  1. Approved WhatsApp Template
                </h3>
                <p className="text-[11px] text-slate-500">
                  Meta requires pre-approved template names (e.g. <code className="font-mono">chetan2026</code>, <code className="font-mono">hello_world</code>).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplateForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 text-xs font-bold shadow-2xs cursor-pointer"
              >
                <Plus size={14} />
                <span>{showTemplateForm ? "Close Form" : "Register Template"}</span>
              </button>
            </div>

            {templates.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {templates.map((tpl) => (
                  <div
                    key={tpl._id}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      selectedTemplateId === tpl._id
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => applyTemplateToComposer(tpl)}
                  >
                    <span>{tpl.displayName || tpl.name}</span>
                    <span className="text-[10px] font-mono opacity-60">({tpl.languageCode})</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTemplate(tpl._id);
                      }}
                      className="text-slate-400 hover:text-rose-600"
                      title="Delete template"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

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
                  Header Media Type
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
                  Body Variables ({"{{1}}"}, {"{{2}}"}, ...)
                </label>
                <button
                  type="button"
                  onClick={() => setBodyParams([...bodyParams, ""])}
                  className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  + Add Variable
                </button>
              </div>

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
                <span>Merge tags:</span>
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
            <h3 className="text-sm font-black text-slate-900">2. Audience & Delivery</h3>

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
                  <option value="all">All Platform Users</option>
                  <option value="free_tier">Free Tier Users</option>
                  <option value="paid_users">Paid Subscribers</option>
                  <option value="csv">Saved Contact CSV</option>
                  <option value="manual">Manual Phone List</option>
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
                Reachable WhatsApp Numbers:{" "}
                <strong className="text-emerald-700">{audiencePreview.reachableCount}</strong>
              </span>
              <span className="text-[11px] text-slate-400">
                {audiencePreview.missingPhoneCount} skipped (no valid phone)
              </span>
            </div>

            {/* Test Send Row */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                placeholder="Test phone (e.g. 919876543210)"
                className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-mono"
              />
              <button
                type="button"
                onClick={handleTestSend}
                disabled={sendingTest}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 text-xs font-bold cursor-pointer"
              >
                <Smartphone size={14} />
                <span>{sendingTest ? "Testing..." : statusInfo.dryRun ? "Simulate Test Send" : "Send Test"}</span>
              </button>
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

            {lastResult && (
              <div
                className={`rounded-xl border p-3.5 text-xs space-y-2 ${
                  lastResult.success
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                    : "border-rose-200 bg-rose-50 text-rose-900"
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>
                    {lastResult.success
                      ? lastResult.dryRun
                        ? "✅ Dry-Run Simulation Succeeded (₹0 Spent)"
                        : "✅ WhatsApp Sent Successfully"
                      : `❌ Error: ${lastResult.error || lastResult.message}`}
                  </span>
                  {(lastResult.payload || lastResult.samplePayload) && (
                    <button
                      type="button"
                      onClick={() => setShowJsonInspector((v) => !v)}
                      className="inline-flex items-center gap-1 text-[11px] underline cursor-pointer"
                    >
                      <Code2 size={12} />
                      <span>{showJsonInspector ? "Hide Payload" : "Inspect V3 JSON"}</span>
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
        <div className="lg:col-span-5 space-y-5">
          {/* WhatsApp Bubble Preview */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">Live WhatsApp Preview</h3>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                {languageCode}
              </span>
            </div>

            <div className="rounded-2xl bg-[#efeae2] p-4 border border-slate-200">
              <div className="max-w-xs rounded-2xl rounded-tl-xs bg-white p-3 shadow-xs space-y-2">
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
                <p className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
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

          {/* Campaign History */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-black text-slate-900">Recent WhatsApp Campaigns</h3>
            {campaigns.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
                No WhatsApp campaigns run yet.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {campaigns.map((c) => (
                  <div
                    key={c._id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 truncate">{c.campaignName}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                          c.dryRun
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        {c.dryRun ? "Dry-Run" : "Live"}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      Template: {c.templateName} • Sent: {c.sentCount}/{c.totalTargets} (Skipped:{" "}
                      {c.skippedNoPhone})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
