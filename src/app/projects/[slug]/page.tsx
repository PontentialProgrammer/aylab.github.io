import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { PROJECTS } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((proj) => ({
    slug: proj.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — Projects`,
    description: project.description,
  };
}

export default async function ProjectSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Breadcrumb */}
      <div className="mb-10">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          <span>All projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="mb-12">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="rounded-full bg-[#C87A4B]/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#E08A54]">
            {project.status}
          </span>
          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
            {project.year}
          </span>
        </div>

        <h1 className="font-[family-name:var(--font-headline)] text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-5xl">
          {project.title}
        </h1>

        <p className="mt-3 font-[family-name:var(--font-body)] text-base leading-relaxed text-[var(--fg-muted)]">
          {project.description}
        </p>

        {/* Tech stack pills */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border)] bg-[var(--bg-raised)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-8 flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C87A4B] px-4 py-2 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE] transition-colors hover:bg-[#E08A54]"
            >
              <span>Live Preview</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2 font-[family-name:var(--font-headline)] text-xs font-medium text-[var(--fg)] transition-colors hover:border-[#C87A4B]"
            >
              <span>Source Repository</span>
            </a>
          )}
        </div>
      </header>

      {/* Main Narrative / Case Study */}
      <div
        className="prose mx-auto border-t border-[var(--border)] pt-8"
        dangerouslySetInnerHTML={{ __html: project.fullStory }}
      />
    </article>
  );
}
