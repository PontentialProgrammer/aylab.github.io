import Link from "next/link";
import NewsletterForm from "@/components/newsletter-form";
import { PROJECTS } from "@/data/projects";
import { WRITINGS } from "@/data/writings";

const latestProjects = PROJECTS.slice(0, 3);
const latestWriting = WRITINGS.slice(0, 4);

const typeBadgeColors: Record<string, string> = {
  Essay: "bg-[#C87A4B]/15 text-[#E08A54]",
  Poem: "bg-[var(--border)] text-[var(--fg-muted)]",
  Story: "bg-[#C87A4B]/10 text-[#C87A4B]",
  Technical: "bg-[var(--bg-raised)] text-[var(--fg-muted)]",
  Note: "bg-[var(--bg-raised)] text-[var(--fg-muted)]",
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* ── Hero ── */}
      <section className="pb-16 pt-20 md:pb-24 md:pt-28">
        {/* Accent marker */}
        <div className="mb-6 flex items-center gap-3">
          <div className="h-0.5 w-10 bg-[#C87A4B]" />
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#C87A4B]">
            Portfolio & Notebook
          </span>
        </div>

        <h1 className="font-[family-name:var(--font-headline)] text-4xl font-extrabold tracking-tight text-[var(--fg)] md:text-6xl lg:text-7xl">
          Ayotomiwa Oyewumi
        </h1>

        <p className="mt-4 font-[family-name:var(--font-headline)] text-lg font-medium text-[var(--fg-muted)] md:text-xl">
          Systems Engineer · Applied ML · Writer
        </p>

        <p className="mt-4 max-w-xl font-[family-name:var(--font-body)] text-base leading-relaxed text-[var(--fg-muted)] md:text-lg">
          I build at the intersection of machine learning, robotics, and
          distributed software, and write about the craft that connects them —
          essays, verse, short fiction, and technical notes.
        </p>

        {/* Social row */}
        <div className="mt-8 flex items-center gap-5 font-[family-name:var(--font-body)] text-xs">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-muted)] transition-colors hover:text-[#C87A4B]"
          >
            LinkedIn
          </a>
          <span className="text-[var(--border)]">/</span>
          <a
            href="https://github.com/PontentialProgrammer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-muted)] transition-colors hover:text-[#C87A4B]"
          >
            GitHub
          </a>
          <span className="text-[var(--border)]">/</span>
          <a
            href="https://substack.com/@icarusdaeda"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fg-muted)] transition-colors hover:text-[#C87A4B]"
          >
            Substack
          </a>
          <span className="text-[var(--border)]">/</span>
          <Link
            href="/admin"
            className="text-[var(--fg-muted)]/60 transition-colors hover:text-[#C87A4B]"
            title="Studio Gate"
          >
            Studio
          </Link>
        </div>
      </section>

      {/* ── Latest Work Grid ── */}
      <section className="grid gap-14 pb-24 md:grid-cols-2 md:gap-12">
        {/* Projects column */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h2 className="font-[family-name:var(--font-headline)] text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Featured Projects
            </h2>
            <Link
              href="/projects"
              className="font-[family-name:var(--font-body)] text-xs text-[#C87A4B] transition-colors hover:text-[#E08A54]"
            >
              All projects →
            </Link>
          </div>

          <div className="flex flex-col gap-3.5">
            {latestProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/40 p-5 transition-all duration-200 hover:border-[#C87A4B]/40 hover:bg-[var(--bg-raised)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-headline)] text-base font-bold text-[var(--fg)] transition-colors group-hover:text-[#E08A54]">
                    {project.title}
                  </h3>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--fg-muted)]">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1.5 font-[family-name:var(--font-body)] text-xs leading-relaxed text-[var(--fg-muted)]">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--fg-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Writing column */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h2 className="font-[family-name:var(--font-headline)] text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Latest Writing
            </h2>
            <Link
              href="/writing"
              className="font-[family-name:var(--font-body)] text-xs text-[#C87A4B] transition-colors hover:text-[#E08A54]"
            >
              All writing →
            </Link>
          </div>

          <div className="flex flex-col divide-y divide-[var(--border)]">
            {latestWriting.map((piece) => (
              <Link
                key={piece.slug}
                href={`/writing/${piece.slug}`}
                className="group flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 font-[family-name:var(--font-body)] text-[10px] font-medium ${
                      typeBadgeColors[piece.type] || ""
                    }`}
                  >
                    {piece.type}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--fg-muted)]">
                    {piece.date}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--fg-muted)]">
                    · {piece.readTime}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-headline)] text-base font-semibold text-[var(--fg)] transition-colors group-hover:text-[#E08A54]">
                  {piece.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter Section ── */}
      <section className="border-t border-[var(--border)] py-16 md:py-20">
        <div className="mx-auto max-w-md text-center">
          <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-wider text-[#C87A4B]">
            Dispatches & Notes
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-headline)] text-2xl font-bold text-[var(--fg)] md:text-3xl">
            Stay in the loop
          </h2>
          <p className="mt-2 font-[family-name:var(--font-body)] text-sm text-[var(--fg-muted)]">
            Reflections on software, verse, and systems engineering. No noise.
          </p>

          <NewsletterForm />

          <p className="mt-4 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Also syndicated on{" "}
            <a
              href="https://substack.com/@icarusdaeda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C87A4B] underline transition-colors hover:text-[#E08A54]"
            >
              Substack
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
