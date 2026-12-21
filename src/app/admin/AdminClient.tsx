"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Lock,
  LogOut,
  Search,
  RefreshCw,
  Download,
  Phone,
  Mail,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Database,
  Bell,
  X,
  Trash2,
  Send,
  ExternalLink,
  Loader2,
  FileText,
  Filter,
  ArrowLeft,
  ShieldCheck,
  TrendingUp,
  Users,
  Sparkles,
} from "lucide-react";
import {
  LEAD_STATUSES,
  LEAD_STATUS_META,
  LeadRecord,
  LeadStats,
  LeadStatus,
} from "@/types/lead";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface StorageStatus {
  mode: string;
  persistent: boolean;
  label: string;
}

interface NotificationStatus {
  emailConfigured: boolean;
  whatsappConfigured: boolean;
  whatsappMode: string;
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildWhatsAppFollowUp(lead: LeadRecord): string {
  const digits = (lead.phone || "").replace(/[^\d]/g, "");
  const target = digits.length === 10 ? `91${digits}` : digits;
  const msg = `Hi ${lead.name}, thank you for contacting BRAYON Technologies regarding *${lead.projectType}* (Ref: ${lead.id}). I am Bajrangi Yadav, Founder & Solutions Architect. When is a good time for a quick call?`;
  return `https://wa.me/${target || "917385121432"}?text=${encodeURIComponent(msg)}`;
}

function isFollowUpDue(lead: LeadRecord): boolean {
  if (!lead.followUpDate) return false;
  if (lead.status === "Converted" || lead.status === "Lost") return false;
  const today = new Date().toISOString().slice(0, 10);
  return lead.followUpDate.slice(0, 10) <= today;
}

export default function AdminClient() {
  const [authState, setAuthState] = useState<"loading" | "unconfigured" | "login" | "authenticated">("loading");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [stats, setStats] = useState<LeadStats | null>(null);
  const [storage, setStorage] = useState<StorageStatus | null>(null);
  const [notifications, setNotifications] = useState<NotificationStatus | null>(null);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [editStatus, setEditStatus] = useState<LeadStatus>("New");
  const [editNotes, setEditNotes] = useState("");
  const [newNoteText, setNewNoteText] = useState("");
  const [editFollowUp, setEditFollowUp] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me", { cache: "no-store" });
      const data = await res.json();
      if (!data.configured) {
        setAuthState("unconfigured");
        return;
      }
      if (data.authenticated) {
        setStorage(data.storage || null);
        setNotifications(data.notifications || null);
        setAuthState("authenticated");
      } else {
        setAuthState("login");
      }
    } catch {
      setAuthState("login");
    }
  }, []);

  const loadLeads = useCallback(async () => {
    setLoadingLeads(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("login");
        return;
      }
      if (!res.ok) {
        throw new Error("Unable to load leads.");
      }
      const data = await res.json();
      setLeads(data.leads || []);
      setStats(data.stats || null);
      setStorage(data.storage || null);
      setNotifications(data.notifications || null);
    } catch (err) {
      setFetchError(err instanceof Error ? err.message : "Failed to load leads.");
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (!data.configured) {
          setAuthState("unconfigured");
          return;
        }
        if (data.authenticated) {
          setStorage(data.storage || null);
          setNotifications(data.notifications || null);
          setAuthState("authenticated");
        } else {
          setAuthState("login");
        }
      })
      .catch(() => {
        if (active) setAuthState("login");
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authState !== "authenticated") return;
    let active = true;
    fetch("/api/leads", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          setAuthState("login");
          return;
        }
        if (!res.ok) throw new Error("Unable to load leads.");
        const data = await res.json();
        if (!active) return;
        setLeads(data.leads || []);
        setStats(data.stats || null);
        setStorage(data.storage || null);
        setNotifications(data.notifications || null);
      })
      .catch((err) => {
        if (active) {
          setFetchError(err instanceof Error ? err.message : "Failed to load leads.");
        }
      });
    return () => {
      active = false;
    };
  }, [authState]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === "NOT_CONFIGURED") {
          setAuthState("unconfigured");
          return;
        }
        setLoginError(data.error || "Invalid password.");
        return;
      }
      setPassword("");
      setAuthState("authenticated");
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setLeads([]);
    setStats(null);
    setSelectedLead(null);
    setAuthState("login");
  };

  const openLeadDetail = (lead: LeadRecord) => {
    setSelectedLead(lead);
    setEditStatus(lead.status);
    setEditNotes(lead.adminNotes || "");
    setNewNoteText("");
    setEditFollowUp(lead.followUpDate ? lead.followUpDate.slice(0, 10) : "");
    setSaveMessage(null);
  };

  const handleSaveLead = async () => {
    if (!selectedLead) return;
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(selectedLead.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          adminNotes: editNotes,
          addNote: newNoteText.trim() || undefined,
          followUpDate: editFollowUp || null,
        }),
      });
      if (!res.ok) {
        throw new Error("Could not save updates.");
      }
      const data = await res.json();
      const updated: LeadRecord = data.lead;
      setSelectedLead(updated);
      setNewNoteText("");
      setSaveMessage("Saved successfully");
      await loadLeads();
      setTimeout(() => setSaveMessage(null), 2500);
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) return;
      if (selectedLead?.id === leadId) {
        setEditStatus(newStatus);
        setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : prev));
      }
      await loadLeads();
    } catch {
      // ignore inline error; refresh state on next load
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm(`Permanently delete lead ${leadId}?`)) return;
    setDeletingId(leadId);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        if (selectedLead?.id === leadId) setSelectedLead(null);
        await loadLeads();
      }
    } finally {
      setDeletingId(null);
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => set.add(l.projectType));
    return ["All", ...Array.from(set).sort()];
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "All" && lead.status !== statusFilter) return false;
      if (categoryFilter !== "All" && lead.projectType !== categoryFilter) return false;
      if (q) {
        const hay = [
          lead.id,
          lead.name,
          lead.email,
          lead.phone,
          lead.company,
          lead.projectType,
          lead.industry || "",
          lead.message,
          lead.adminNotes,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, statusFilter, categoryFilter, searchQuery]);

  const exportCsv = () => {
    const headers = [
      "ID",
      "Created At",
      "Status",
      "Name",
      "Company",
      "Phone",
      "Email",
      "Category",
      "Industry",
      "Budget",
      "Timeline",
      "Follow-Up Date",
      "Source",
      "Requirements",
      "Admin Notes",
    ];
    const escapeCsv = (val: unknown) => {
      const str = String(val ?? "").replace(/"/g, '""');
      return `"${str}"`;
    };
    const rows = filteredLeads.map((l) =>
      [
        l.id,
        l.createdAt,
        l.status,
        l.name,
        l.company,
        l.phone,
        l.email,
        l.projectType,
        l.industry || "",
        l.budget,
        l.timeline,
        l.followUpDate || "",
        l.source,
        l.message,
        l.adminNotes,
      ]
        .map(escapeCsv)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brayon-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authState === "loading") {
    return (
      <div className="min-h-screen bg-[#070a12] flex items-center justify-center text-slate-300">
        <div className="flex items-center gap-3 text-sm font-mono">
          <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          <span>Loading BRAYON Admin Panel...</span>
        </div>
      </div>
    );
  }

  if (authState === "unconfigured") {
    return (
      <div className="min-h-screen bg-[#070a12] flex items-center justify-center p-4">
        <div className="max-w-lg w-full rounded-2xl bg-[#0d1322] border border-amber-500/30 p-8 space-y-5 text-slate-200">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-white">Admin Panel Setup Required</h1>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              For security, the Lead Management Admin Panel requires an administrator password configured via environment variables.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#070a12] border border-white/10 font-mono text-xs space-y-1.5 text-slate-300">
            <div className="text-slate-500"># Add to .env.local (and Vercel Env Vars):</div>
            <div>ADMIN_PASSWORD=<span className="text-blue-400">your-strong-password</span></div>
            <div>ADMIN_SESSION_SECRET=<span className="text-blue-400">random-32-char-secret</span></div>
          </div>
          <p className="text-xs text-slate-400">
            After saving the variables, restart the server or redeploy, then refresh this page to sign in.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={checkAuth}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Re-check Configuration
            </button>
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm text-slate-300 transition-colors"
            >
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (authState === "login") {
    return (
      <div className="min-h-screen bg-[#070a12] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl bg-[#0d1322] border border-white/10 p-8 shadow-2xl space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="relative h-9 w-40">
              <Image
                src="/brayon-logo-vector-dark.svg"
                alt="BRAYON Technologies"
                fill
                className="object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-mono uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>CRM &amp; Lead Admin</span>
            </div>
            <h1 className="text-xl font-semibold text-white">Sign in to Admin Panel</h1>
            <p className="text-xs text-slate-400">
              Manage inquiries, consultation bookings, lead statuses, follow-ups, and notes.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  autoFocus
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#070a12] border border-white/10 text-white text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Unlock Admin Dashboard</span>
              )}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-white/[0.06]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to BRAYON website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0a1020]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" className="relative h-7 w-32 shrink-0">
              <Image
                src="/brayon-logo-vector-dark.svg"
                alt="BRAYON Technologies"
                fill
                className="object-contain object-left"
              />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-white/10" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-blue-300 uppercase tracking-wider truncate">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lead Management CRM</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-300 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={loadLeads}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 cursor-pointer transition-colors"
              title="Refresh leads"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLeads ? "animate-spin text-blue-400" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs text-blue-300 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-red-500/20 border border-white/[0.08] hover:border-red-500/30 text-xs text-slate-300 hover:text-red-300 cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Integration Status Strip */}
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono">
          {storage && (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                storage.persistent
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                  : "bg-amber-500/10 text-amber-300 border-amber-500/25"
              }`}
            >
              <Database className="w-3 h-3" />
              <span>{storage.label}</span>
            </span>
          )}
          {notifications && (
            <>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                  notifications.emailConfigured
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                    : "bg-slate-500/10 text-slate-400 border-white/10"
                }`}
              >
                <Bell className="w-3 h-3" />
                <span>Email Alerts: {notifications.emailConfigured ? "Active" : "Not Set"}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                  notifications.whatsappConfigured
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                    : "bg-blue-500/10 text-blue-300 border-blue-500/25"
                }`}
              >
                <WhatsAppIcon className="w-3 h-3" />
                <span>
                  WhatsApp:{" "}
                  {notifications.whatsappConfigured
                    ? `Auto (${notifications.whatsappMode})`
                    : "Direct Chat Ready"}
                </span>
              </span>
            </>
          )}
        </div>

        {/* KPI Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-white/[0.08]">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>TOTAL LEADS</span>
                <Users className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white mt-2">{stats.total}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{stats.thisWeek} in last 7 days</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-blue-500/20">
              <div className="text-[11px] font-mono text-blue-300">NEW</div>
              <div className="text-2xl font-bold font-mono text-white mt-2">{stats.byStatus.New}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Awaiting contact</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-indigo-500/20">
              <div className="text-[11px] font-mono text-indigo-300">QUALIFIED</div>
              <div className="text-2xl font-bold font-mono text-white mt-2">
                {stats.byStatus.Qualified + stats.byStatus.Contacted}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Active pipeline</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-amber-500/20">
              <div className="text-[11px] font-mono text-amber-300">PROPOSAL SENT</div>
              <div className="text-2xl font-bold font-mono text-white mt-2">
                {stats.byStatus["Proposal Sent"]}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Decision pending</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-emerald-500/25">
              <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                <span>CONVERTED</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white mt-2">
                {stats.byStatus.Converted}
              </div>
              <div className="text-[11px] text-emerald-400/80 mt-0.5">
                {stats.convertedRate}% win rate
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d1322] border border-white/[0.08]">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>FOLLOW-UPS DUE</span>
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div
                className={`text-2xl font-bold font-mono mt-2 ${
                  stats.followUpsDue > 0 ? "text-amber-300" : "text-white"
                }`}
              >
                {stats.followUpsDue}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Today or overdue</div>
            </div>
          </div>
        )}

        {/* Filters Toolbar */}
        <div className="p-4 rounded-2xl bg-[#0d1322] border border-white/[0.08] space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, company, phone, email, ID, or requirement..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500 shrink-0" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by project category"
                className="px-3 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-xs sm:text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {["All", ...LEAD_STATUSES].map((status) => {
              const active = statusFilter === status;
              const count =
                status === "All"
                  ? stats?.total ?? leads.length
                  : stats?.byStatus[status as LeadStatus] ?? 0;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono shrink-0 border transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? "bg-blue-600 text-white border-blue-500"
                      : "bg-[#070a12] text-slate-400 border-white/[0.08] hover:text-white hover:border-white/20"
                  }`}
                >
                  <span>{status}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] ${
                      active ? "bg-white/20 text-white" : "bg-white/[0.06] text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Leads Table */}
        <div className="rounded-2xl bg-[#0d1322] border border-white/[0.08] overflow-hidden">
          {fetchError && (
            <div className="p-4 bg-red-950/40 border-b border-red-500/30 text-sm text-red-300">
              {fetchError}
            </div>
          )}

          {loadingLeads && leads.length === 0 ? (
            <div className="p-16 text-center text-slate-400 text-sm flex flex-col items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
              <span>Fetching project inquiries...</span>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="p-16 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-600 mx-auto" />
              <div className="text-base font-medium text-white">No leads match your filters</div>
              <p className="text-xs text-slate-400">
                Try clearing your search or selecting &ldquo;All&rdquo; status.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#090f1d] text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-4">Lead / Business</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Project &amp; Budget</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Follow-Up</th>
                    <th className="py-3.5 px-4">Received</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {filteredLeads.map((lead) => {
                    const meta = LEAD_STATUS_META[lead.status];
                    const due = isFollowUpDue(lead);
                    return (
                      <tr
                        key={lead.id}
                        className="hover:bg-white/[0.02] transition-colors align-top"
                      >
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => openLeadDetail(lead)}
                            className="text-left group cursor-pointer"
                          >
                            <div className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                              {lead.name}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">{lead.company}</div>
                            <div className="text-[10px] font-mono text-slate-500 mt-1">
                              {lead.id}
                              {lead.preferredDate && (
                                <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                                  Call: {lead.preferredDate}
                                </span>
                              )}
                            </div>
                          </button>
                        </td>

                        <td className="py-4 px-4 text-xs space-y-1">
                          {lead.phone && (
                            <div className="flex items-center gap-1.5 text-slate-200 font-mono">
                              <Phone className="w-3 h-3 text-slate-500" />
                              <span>{lead.phone}</span>
                            </div>
                          )}
                          {lead.email && (
                            <div className="flex items-center gap-1.5 text-slate-400 break-all">
                              <Mail className="w-3 h-3 text-slate-500 shrink-0" />
                              <span>{lead.email}</span>
                            </div>
                          )}
                        </td>

                        <td className="py-4 px-4 text-xs space-y-1">
                          <div className="font-medium text-white">{lead.projectType}</div>
                          <div className="font-mono text-emerald-300">{lead.budget}</div>
                          <div className="text-slate-500">{lead.timeline}</div>
                        </td>

                        <td className="py-4 px-4">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleQuickStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            aria-label={`Change status for ${lead.name}`}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border cursor-pointer focus:outline-none ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
                          >
                            {LEAD_STATUSES.map((s) => (
                              <option
                                key={s}
                                value={s}
                                className="bg-[#0d1322] text-slate-100"
                              >
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="py-4 px-4 text-xs">
                          {lead.followUpDate ? (
                            <span
                              className={`inline-flex items-center gap-1.5 font-mono px-2 py-1 rounded-md border ${
                                due
                                  ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                                  : "bg-white/[0.04] text-slate-300 border-white/[0.08]"
                              }`}
                            >
                              <Calendar className="w-3 h-3" />
                              <span>{formatDate(lead.followUpDate)}</span>
                            </span>
                          ) : (
                            <span className="text-slate-600 text-xs">Not set</span>
                          )}
                        </td>

                        <td className="py-4 px-4 text-xs text-slate-400 font-mono whitespace-nowrap">
                          <div>{formatDate(lead.createdAt)}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{lead.source}</div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={buildWhatsAppFollowUp(lead)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Follow up on WhatsApp"
                              className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-colors"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" />
                            </a>
                            <button
                              type="button"
                              onClick={() => openLeadDetail(lead)}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-medium cursor-pointer transition-colors"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              disabled={deletingId === lead.id}
                              title="Delete lead"
                              className="p-2 rounded-lg bg-white/[0.04] hover:bg-red-500/20 text-slate-400 hover:text-red-300 border border-white/[0.06] cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Lead Detail Slide-Over Drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="w-full max-w-xl bg-[#0a1020] border-l border-white/10 h-full overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <div className="text-[11px] font-mono text-blue-400 uppercase tracking-wider">
                  {selectedLead.id}
                </div>
                <h2 className="text-2xl font-semibold text-white mt-1">
                  {selectedLead.name}
                </h2>
                <div className="text-sm text-slate-400">{selectedLead.company}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close lead details"
                className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={buildWhatsAppFollowUp(selectedLead)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </a>
              {selectedLead.phone && (
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="py-2.5 px-3 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              )}
              {selectedLead.email && (
                <a
                  href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(
                    `Re: Your BRAYON Technologies Inquiry (${selectedLead.id})`
                  )}`}
                  className="py-2.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              )}
            </div>

            {/* Inquiry Metadata */}
            <div className="p-5 rounded-2xl bg-[#070a12] border border-white/[0.08] space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Category</div>
                  <div className="text-white font-medium mt-0.5">{selectedLead.projectType}</div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Budget</div>
                  <div className="text-emerald-300 font-mono font-semibold mt-0.5">
                    {selectedLead.budget}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Timeline</div>
                  <div className="text-slate-200 mt-0.5">{selectedLead.timeline}</div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Received</div>
                  <div className="text-slate-200 font-mono mt-0.5">
                    {formatDateTime(selectedLead.createdAt)}
                  </div>
                </div>
                {selectedLead.industry && (
                  <div>
                    <div className="text-slate-500 font-mono uppercase text-[10px]">Industry</div>
                    <div className="text-slate-200 mt-0.5">{selectedLead.industry}</div>
                  </div>
                )}
                {selectedLead.preferredDate && (
                  <div>
                    <div className="text-slate-500 font-mono uppercase text-[10px]">
                      Consultation Slot
                    </div>
                    <div className="text-emerald-300 mt-0.5">
                      {selectedLead.preferredDate}{" "}
                      {selectedLead.preferredTimeSlot || ""} (
                      {selectedLead.meetingMode || "Google Meet"})
                    </div>
                  </div>
                )}
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Phone</div>
                  <div className="text-slate-200 font-mono mt-0.5">
                    {selectedLead.phone || "—"}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono uppercase text-[10px]">Email</div>
                  <div className="text-slate-200 break-all mt-0.5">
                    {selectedLead.email || "—"}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.06]">
                <div className="text-slate-500 font-mono uppercase text-[10px] mb-1">
                  Project Requirements
                </div>
                <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {selectedLead.message}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-mono text-slate-500">
                <span>Source: {selectedLead.source}</span>
                <span>Landing: {selectedLead.landingPage}</span>
                <span>Email Sent: {selectedLead.emailSent ? "Yes" : "No"}</span>
                <span>WA Auto: {selectedLead.whatsappNotified ? "Yes" : "No"}</span>
              </div>
            </div>

            {/* Editable Pipeline Controls */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Lead Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as LeadStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Follow-Up Date
                  </label>
                  <input
                    type="date"
                    value={editFollowUp}
                    onChange={(e) => setEditFollowUp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Admin Summary Notes
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Key requirements discussed, proposal amount, decision makers..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Add Follow-Up Log Entry
                </label>
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="e.g., Called client, sent ₹1.2L ERP proposal on WhatsApp..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveLead}
                  disabled={saving}
                  className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
                {saveMessage && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{saveMessage}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Activity / Note History */}
            {selectedLead.noteHistory.length > 0 && (
              <div className="pt-4 border-t border-white/[0.08] space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Follow-Up History</span>
                </div>
                <div className="space-y-2.5">
                  {selectedLead.noteHistory.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-xl bg-[#070a12] border border-white/[0.06] text-xs"
                    >
                      <p className="text-slate-200 leading-relaxed">{note.text}</p>
                      <div className="text-[10px] font-mono text-slate-500 mt-1.5">
                        {note.author} · {formatDateTime(note.createdAt)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
