"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDownToLine, LogOut, LockKeyhole } from "lucide-react";
import type { TipRecord, TipStatus } from "@/lib/tips-store";

const STATUSES: TipStatus[] = ["NEW", "IN REVIEW", "ARCHIVED"];

export function AdminInbox() {
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<TipRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/submissions", { cache: "no-store" });
    if (!response.ok) {
      setAuthenticated(false);
      setSubmissions([]);
      setChecking(false);
      return;
    }
    const data = (await response.json()) as { submissions: TipRecord[] };
    setSubmissions(data.submissions);
    setAuthenticated(true);
    setChecking(false);
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/admin/submissions", { cache: "no-store" })
      .then(async (response) => {
        if (!active) return;
        if (!response.ok) {
          setAuthenticated(false);
          setSubmissions([]);
          return;
        }
        const data = (await response.json()) as { submissions: TipRecord[] };
        setSubmissions(data.submissions);
        setAuthenticated(true);
      })
      .catch(() => {
        if (!active) return;
        setAuthenticated(false);
        setSubmissions([]);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Login failed.");
        return;
      }
      setToken("");
      await load();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setAuthenticated(false);
      setSubmissions([]);
    }
  }

  async function changeStatus(id: string, status: TipStatus) {
    setError("");
    try {
      const response = await fetch(`/api/admin/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        setError("Status could not be updated.");
        return;
      }
      setSubmissions((current) =>
        current.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    } catch {
      setError("Network error. Status was not updated.");
    }
  }

  if (checking) {
    return <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Checking access…</p>;
  }

  if (!authenticated) {
    return (
      <div className="max-w-md border border-line bg-surface p-6 sm:p-8">
        <div className="flex h-10 w-10 items-center justify-center border border-alert text-alert">
          <LockKeyhole size={18} aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-display text-2xl font-bold uppercase text-paper">Editor access</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Restricted to editors with the configured access token. The session is held in an
          HttpOnly cookie for this browser.
        </p>
        <form onSubmit={login} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-token" className="field-label">
              Editor token
            </label>
            <input
              id="admin-token"
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              className="field"
              autoComplete="current-password"
              required
            />
          </div>
          {error && (
            <p role="alert" className="text-xs text-[#ff7a7a]">
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Checking…" : "Unlock inbox"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
          {submissions.length} {submissions.length === 1 ? "submission" : "submissions"}
        </p>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted hover:text-alert"
        >
          <LogOut size={13} aria-hidden="true" /> Lock inbox
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 border border-alert/50 bg-alert-soft/30 p-3 text-sm text-[#ff9a9a]">
          {error}
        </p>
      )}

      {submissions.length === 0 ? (
        <div className="border border-line bg-surface p-10 text-center">
          <p className="font-display text-xl font-semibold uppercase text-paper">Inbox empty</p>
          <p className="mt-2 text-sm text-muted">No tips have been submitted yet.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {submissions.map((submission) => (
            <article key={submission.id} className="border border-line bg-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] text-alert">{submission.category}</span>
                  <span className="font-mono text-[10px] text-muted">
                    {new Date(submission.createdAt).toUTCString()}
                  </span>
                </div>
                <select
                  value={submission.status}
                  onChange={(event) => changeStatus(submission.id, event.target.value as TipStatus)}
                  className="border border-line bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper"
                  aria-label={`Status for ${submission.subject}`}
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-paper">
                {submission.subject}
              </h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {submission.institution} / REF {submission.id}
              </p>
              <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#d6d5d0]">
                {submission.description}
              </p>
              <p className="mt-4 text-xs text-muted">
                Preferred contact: {submission.preferredContact || "Not provided"}
              </p>

              {submission.files.length > 0 && (
                <div className="mt-5 border-t border-line pt-4">
                  <p className="eyebrow">Attachments</p>
                  <ul className="mt-3 space-y-2">
                    {submission.files.map((file) => (
                      <li key={file.storedName}>
                        <a
                          href={`/api/admin/files/${submission.id}/${encodeURIComponent(file.storedName)}`}
                          className="inline-flex items-center gap-2 text-xs text-paper hover:text-alert"
                        >
                          <ArrowDownToLine size={13} aria-hidden="true" />
                          {file.originalName} ({(file.size / 1024).toFixed(0)} KB)
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
