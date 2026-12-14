import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { WRITINGS } from "@/data/writings";
import ShareButton from "@/components/share-button";
import NewsletterForm from "@/components/newsletter-form";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WRITINGS.map((piece) => ({
    slug: piece.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const piece = WRITINGS.find((w) => w.slug === slug);
  if (!piece) return { title: "Writing not found" };

  return {
    title: piece.title,
    description: piece.excerpt,
    openGraph: {
      title: `${piece.title} — AY.LAB`,
      description: piece.excerpt,
      type: "article",
    },
  };
}

const typeBadgeColors: Record<string, string> = {
  Essay: "bg-[#C87A4B]/15 text-[#E08A54]",
  Poem: "bg-[var(--border)] text-[var(--fg-muted)]",
  Story: "bg-[#C87A4B]/10 text-[#C87A4B]",
  Technical: "bg-[var(--bg-raised)] text-[var(--fg-muted)]",
  Note: "bg-[var(--bg-raised)] text-[var(--fg-muted)]",
};

export default async function WritingSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const piece = WRITINGS.find((w) => w.slug === slug);

  if (!piece) {
    notFound();
  }

  const isPoem = piece.type === "Poem";

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Navigation breadcrumb */}
      <div className="mb-10 flex items-center justify-between">
        <Link
          href="/writing"
          className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          <span>All writing</span>
        </Link>
        <ShareButton title={piece.title} />
      </div>

      {/* Header */}
      <header className={`mb-12 ${isPoem ? "text-center" : ""}`}>
        <div
          className={`mb-3 flex items-center gap-2.5 ${
            isPoem ? "justify-center" : ""
          }`}
        >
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

        <h1
          className={`font-[family-name:var(--font-headline)] text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-5xl ${
            isPoem ? "mx-auto max-w-lg leading-tight" : "leading-tight"
          }`}
        >
          {piece.title}
        </h1>

        {!isPoem && piece.tags && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {piece.tags.map((tag) => (
              <span
                key={tag}
                className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--fg-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Content Rendering */}
      {isPoem && !/<[a-z][\s\S]*>/i.test(piece.content) ? (
        <div className="mx-auto max-w-md py-6 text-center">
          <div className="whitespace-pre-line font-[family-name:var(--font-body)] text-base leading-loose text-[var(--fg)]">
            {piece.content.trim()}
          </div>
          <div className="mx-auto mt-12 h-0.5 w-10 bg-[var(--accent)]/60" />
        </div>
      ) : (
        <div
          className={`prose mx-auto ${isPoem ? "text-center" : ""}`}
          dangerouslySetInnerHTML={{ __html: piece.content }}
        />
      )}

      {/* Bottom section: author note + newsletter */}
      <div className="mt-20 border-t border-[var(--border)] pt-12">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)]/60 p-8">
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#C87A4B]">
            Dispatch Notes
          </span>
          <h2 className="mt-1.5 font-[family-name:var(--font-headline)] text-xl font-bold text-[var(--fg)]">
            Subscribe for new writings
          </h2>
          <p className="mt-1 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
            Occasional essays on machine learning, distributed systems, and literature.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </article>
  );
}
