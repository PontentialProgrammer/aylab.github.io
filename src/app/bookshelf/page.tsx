import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bookshelf",
  description: "Books I've read, am reading, and recommend.",
};

const books = [
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    status: "reading" as const,
    note: "Dense, rigorous, and indispensable for anyone building distributed systems.",
  },
  {
    title: "The Remains of the Day",
    author: "Kazuo Ishiguro",
    status: "reading" as const,
    note: "Masterclass in unsaid words and subtle emotional restraint.",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    status: "read" as const,
    note: "Formative in instilling discipline around naming and single responsibility.",
  },
  {
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    status: "read" as const,
    note: "The foundational text of African literature. Beautifully spare sentences.",
  },
  {
    title: "Deep Learning",
    author: "Ian Goodfellow et al.",
    status: "read" as const,
    note: "The definitive mathematical treatment of modern architectures.",
  },
  {
    title: "A Swim in a Pond in the Rain",
    author: "George Saunders",
    status: "recommend" as const,
    note: "The finest treatise on the microscopic mechanics of fiction.",
  },
  {
    title: "The Pragmatic Programmer",
    author: "David Thomas & Andrew Hunt",
    status: "recommend" as const,
    note: "Timeless mental models for sustainable software delivery.",
  },
];

const statusLabels: Record<string, { label: string; color: string }> = {
  reading: { label: "Currently Reading", color: "text-[#E08A54]" },
  read: { label: "Completed", color: "text-[var(--fg-muted)]" },
  recommend: { label: "Recommended", color: "text-[#C87A4B]" },
};

export default function BookshelfPage() {
  const grouped = {
    reading: books.filter((b) => b.status === "reading"),
    read: books.filter((b) => b.status === "read"),
    recommend: books.filter((b) => b.status === "recommend"),
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Header */}
      <div className="mb-12">
        <div className="mb-4 h-0.5 w-10 bg-[#C87A4B]" />
        <h1 className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-[var(--fg)] md:text-5xl">
          Bookshelf
        </h1>
        <p className="mt-3 font-[family-name:var(--font-body)] text-base text-[var(--fg-muted)]">
          Volumes that have shaped how I write, code, and perceive the world.
        </p>
      </div>

      {/* Sections */}
      {(["reading", "read", "recommend"] as const).map((status) => (
        <section key={status} className="mb-12">
          <div className="mb-5 flex items-center gap-3 border-b border-[var(--border)] pb-2.5">
            <h2
              className={`font-[family-name:var(--font-headline)] text-xs font-semibold uppercase tracking-wider ${statusLabels[status].color}`}
            >
              {statusLabels[status].label}
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {grouped[status].map((book) => (
              <div
                key={book.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/30 p-5 transition-colors hover:bg-[var(--bg-raised)]"
              >
                <h3 className="font-[family-name:var(--font-headline)] text-base font-bold text-[var(--fg)]">
                  {book.title}
                </h3>
                <p className="mt-0.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
                  {book.author}
                </p>
                {book.note && (
                  <p className="mt-2.5 font-[family-name:var(--font-body)] text-xs italic leading-relaxed text-[var(--fg-muted)]">
                    &ldquo;{book.note}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
