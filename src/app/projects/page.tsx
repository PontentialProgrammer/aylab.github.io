import Link from "next/link";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built — websites, systems, and experiments.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      {/* Header */}
      <div className="mb-12">
        <div className="mb-4 h-0.5 w-10 bg-[#C87A4B]" />
        <h1 className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-[var(--fg)] md:text-5xl">
          Projects
        </h1>
        <p className="mt-3 max-w-xl font-[family-name:var(--font-body)] text-base text-[var(--fg-muted)]">
          Applied machine learning, distributed platforms, and embedded hardware.
        </p>
      </div>

      {/* Project grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/30 p-6 transition-all duration-200 hover:border-[#C87A4B]/40 hover:bg-[var(--bg-raised)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
                  {project.year}
                </span>
                <span className="rounded-full bg-[#C87A4B]/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#E08A54]">
                  {project.status}
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-headline)] text-xl font-bold text-[var(--fg)] transition-colors group-hover:text-[#E08A54]">
                {project.title}
              </h2>
              <p className="mt-2 font-[family-name:var(--font-body)] text-xs leading-relaxed text-[var(--fg-muted)]">
                {project.description}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--fg-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
