"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 3500);
  };

  return (
    <div className="mt-6">
      {status === "success" ? (
        <p className="font-[family-name:var(--font-body)] text-xs font-medium text-[#E08A54]">
          Thank you. You are on the subscriber dispatch. ✓
        </p>
      ) : (
        <form
          className="flex flex-col gap-2.5 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg)] placeholder-[var(--fg-muted)] outline-none transition-colors focus:border-[#C87A4B]"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#C87A4B] px-5 py-2.5 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE] transition-colors hover:bg-[#E08A54]"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
