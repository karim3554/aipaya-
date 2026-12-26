"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Lock, LogOut, RefreshCw } from "lucide-react";

interface InquiryRow {
  id: string;
  fullName: string;
  email: string;
  company: string | null;
  websiteUrl: string | null;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  sourcePage: string;
  status: string;
  createdAt: string;
}

export default function AdminPage() {
  const [status, setStatus] = useState<{ configured: boolean; authenticated: boolean } | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(false);

  async function checkSession() {
    const res = await fetch("/api/admin/auth");
    const data = await res.json();
    setStatus(data);
    if (data.authenticated) {
      await loadInquiries();
    }
  }

  async function loadInquiries() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, []);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Authentication failed.");
      return;
    }
    setPassword("");
    await checkSession();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setInquiries([]);
    await checkSession();
  }

  return (
    <section className="min-h-screen bg-obsidian pt-32 pb-20 text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-cobalt-soft uppercase">
              Restricted Operations
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold">AIPaya Admin Console</h1>
          </div>
          {status?.authenticated && (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={loadInquiries}
                className="inline-flex items-center gap-2 rounded border border-white/20 px-4 py-2 text-[13px] font-semibold hover:border-cobalt-soft"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded border border-white/20 px-4 py-2 text-[13px] font-semibold hover:border-red-400"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>

        {!status ? (
          <p className="mt-10 text-white/65">Checking session...</p>
        ) : !status.configured ? (
          <div className="mt-10 max-w-xl rounded-[6px] border border-amber-400/30 bg-amber-500/10 p-6 text-[14.5px] text-amber-100">
            Admin authentication is disabled until <code>ADMIN_PASSWORD</code> and{" "}
            <code>ADMIN_SESSION_SECRET</code> are configured in your environment variables.
          </div>
        ) : !status.authenticated ? (
          <form onSubmit={handleLogin} className="mt-12 max-w-md rounded-[6px] border border-white/12 bg-slate-studio p-8">
            <div className="flex items-center gap-2 text-cobalt-soft">
              <Lock className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em]">Admin Sign In</span>
            </div>
            <label htmlFor="admin-pw" className="mt-5 block text-[13px] font-semibold text-white/85">
              Administrator Password
            </label>
            <input
              id="admin-pw"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded border border-white/20 bg-obsidian px-4 py-3 text-white focus:border-cobalt-bright focus:outline-none"
            />
            {error && <p className="mt-3 text-[13px] text-red-400">{error}</p>}
            <button
              type="submit"
              className="mt-5 w-full rounded bg-cobalt py-3 text-[14px] font-semibold text-white hover:bg-cobalt-bright"
            >
              Sign In
            </button>
          </form>
        ) : (
          <div className="mt-10">
            <p className="mb-4 text-[14px] text-white/70">
              Total stored inquiries: <strong className="text-white">{inquiries.length}</strong>
            </p>
            {inquiries.length === 0 ? (
              <div className="rounded border border-white/12 bg-slate-studio p-8 text-white/65">
                No project inquiries recorded yet.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="rounded-[6px] border border-white/12 bg-slate-studio p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] text-cobalt-soft">{inq.id}</span>
                        <h2 className="font-display text-xl font-bold">{inq.fullName} — {inq.service}</h2>
                      </div>
                      <span className="rounded bg-cobalt/20 px-3 py-1 font-mono text-[11px] text-cobalt-soft">
                        {inq.budget} · {inq.timeline}
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] text-white/70">
                      {inq.email} {inq.company ? `· ${inq.company}` : ""} {inq.websiteUrl ? `· ${inq.websiteUrl}` : ""}
                    </p>
                    <p className="mt-4 whitespace-pre-line text-[14.5px] text-white/85">{inq.description}</p>
                    <p className="mt-3 font-mono text-[11px] text-white/45">
                      Received: {new Date(inq.createdAt).toLocaleString()} · Source: /{inq.sourcePage}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

