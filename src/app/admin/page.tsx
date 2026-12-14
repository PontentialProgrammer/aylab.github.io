"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminAuthProvider, useAdminAuth } from "@/lib/admin-auth";
import { isSupabaseConfigured } from "@/lib/supabase";
import { WRITINGS } from "@/data/writings";

function AdminDashboard() {
  const { logout } = useAdminAuth();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
      {/* Top bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E08A54]" />
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#E08A54]">
              Studio Workspace
            </span>
          </div>
          <h1 className="mt-1 font-[family-name:var(--font-headline)] text-3xl font-extrabold text-[var(--fg)]">
            Writing Studio
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/editor"
            className="inline-flex items-center gap-2 rounded-lg bg-[#C87A4B] px-4 py-2 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE] transition-colors hover:bg-[#E08A54]"
          >
            <span>+ Draft New Piece</span>
          </Link>
          <button
            onClick={logout}
            className="rounded-lg border border-[var(--border)] px-3 py-2 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            Lock Studio
          </button>
        </div>
      </div>

      {/* Supabase status banner */}
      <div className="mb-10 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/60 p-5">
        <h3 className="font-[family-name:var(--font-headline)] text-sm font-bold text-[var(--fg)]">
          Backend Storage:{" "}
          {isSupabaseConfigured ? (
            <span className="text-[#E08A54]">Supabase Connected ✓</span>
          ) : (
            <span className="text-[var(--fg-muted)]">Local Storage / Repo Mode</span>
          )}
        </h3>
        <p className="mt-1 font-[family-name:var(--font-body)] text-xs leading-relaxed text-[var(--fg-muted)]">
          {isSupabaseConfigured
            ? "New publications synchronize directly with your remote database."
            : "Running in local draft mode. Connect NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to sync with remote cloud storage."}
        </p>
      </div>

      {/* Overview Stats */}
      <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/40 p-4">
          <p className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Total Pieces
          </p>
          <p className="mt-1 font-[family-name:var(--font-headline)] text-2xl font-bold text-[var(--fg)]">
            {WRITINGS.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/40 p-4">
          <p className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Published
          </p>
          <p className="mt-1 font-[family-name:var(--font-headline)] text-2xl font-bold text-[#E08A54]">
            {WRITINGS.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/40 p-4">
          <p className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Drafts
          </p>
          <p className="mt-1 font-[family-name:var(--font-headline)] text-2xl font-bold text-[var(--fg-muted)]">
            0
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/40 p-4">
          <p className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Genres
          </p>
          <p className="mt-1 font-[family-name:var(--font-headline)] text-2xl font-bold text-[var(--fg)]">
            5
          </p>
        </div>
      </div>

      {/* Catalog List */}
      <div>
        <h2 className="mb-4 font-[family-name:var(--font-headline)] text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Catalog
        </h2>

        <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/30">
          {WRITINGS.map((piece) => (
            <div
              key={piece.slug}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#C87A4B]/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#E08A54]">
                    {piece.type}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
                    {piece.date}
                  </span>
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-headline)] text-base font-bold text-[var(--fg)]">
                  {piece.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/writing/${piece.slug}`}
                  target="_blank"
                  className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  View live ↗
                </Link>
                <Link
                  href={`/admin/editor?slug=${piece.slug}`}
                  className="rounded border border-[var(--border)] px-2.5 py-1 font-[family-name:var(--font-body)] text-xs text-[#E08A54] hover:border-[#C87A4B]"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PasswordGate() {
  const { login } = useAdminAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(password);
    if (!success) {
      setError(true);
    }
  };

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-8 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C87A4B]/15 text-[#E08A54]">
            🔒
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-headline)] text-2xl font-bold text-[var(--fg)]">
            Studio Keyhole
          </h1>
          <p className="mt-2 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Enter your secret passphrase to unlock the publishing studio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            placeholder="Passphrase (default: aylab2026)"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--fg)] placeholder-[var(--fg-muted)] outline-none transition-colors focus:border-[#C87A4B]"
          />
          {error && (
            <p className="font-[family-name:var(--font-body)] text-xs text-rose-500">
              Incorrect key. Please try again.
            </p>
          )}
          <button
            type="submit"
            className="rounded-lg bg-[#C87A4B] py-2.5 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE] transition-colors hover:bg-[#E08A54]"
          >
            Unlock Studio
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminGate() {
  const { isAuthenticated } = useAdminAuth();
  return isAuthenticated ? <AdminDashboard /> : <PasswordGate />;
}

export default function AdminPage() {
  return (
    <AdminAuthProvider>
      <AdminGate />
    </AdminAuthProvider>
  );
}
