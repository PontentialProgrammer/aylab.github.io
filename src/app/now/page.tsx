import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm currently working on, reading, and thinking about.",
};

export default function NowPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-4 h-0.5 w-10 bg-[#C87A4B]" />
        <h1 className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-[var(--fg)] md:text-5xl">
          Now
        </h1>
        <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
          Last revised: November 2024
        </p>
      </div>

      {/* Content */}
      <div className="prose">
        <p>
          This is a{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            now page
          </a>
          — a public record of what has my focus right now.
        </p>

        <h2>Engineering</h2>
        <ul>
          <li>
            Building out this unified portfolio and in-house drafting platform
            with Next.js and TipTap.
          </li>
          <li>
            Experimenting with quantized vision models on edge compute boards.
          </li>
        </ul>

        <h2>Writing</h2>
        <ul>
          <li>
            Drafting an essay on what embedded programming teaches about code
            brevity.
          </li>
          <li>Revising a sequence of poems exploring twilight in Lagos.</li>
        </ul>

        <h2>Reading</h2>
        <ul>
          <li>
            <em>Designing Data-Intensive Applications</em> by Martin Kleppmann
          </li>
          <li>
            <em>The Remains of the Day</em> by Kazuo Ishiguro
          </li>
        </ul>
      </div>
    </div>
  );
}
