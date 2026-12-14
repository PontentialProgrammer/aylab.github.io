"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { AdminAuthProvider, useAdminAuth } from "@/lib/admin-auth";
import WritingEditor from "@/components/writing-editor";
import { WRITINGS, WritingItem } from "@/data/writings";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function EditorWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const slugParam = searchParams.get("slug");

  const existingPiece = slugParam
    ? WRITINGS.find((w) => w.slug === slugParam)
    : null;

  const [title, setTitle] = useState(existingPiece?.title || "");
  const [slug, setSlug] = useState(existingPiece?.slug || "");
  const [type, setType] = useState<WritingItem["type"]>(
    existingPiece?.type || "Essay"
  );
  const [excerpt, setExcerpt] = useState(existingPiece?.excerpt || "");
  const [content, setContent] = useState(existingPiece?.content || "");
  const [tags, setTags] = useState(existingPiece?.tags?.join(", ") || "");
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [isPreview, setIsPreview] = useState(false);

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!existingPiece) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-")
      );
    }
  };

  // Word count & read time estimator
  const plainText = content.replace(/<[^>]*>/g, " ");
  const wordCount = plainText.trim() === "" ? 0 : plainText.trim().split(/\s+/).length;
  const estimatedReadTime = `${Math.max(1, Math.ceil(wordCount / 200))} min`;

  const handleSave = async (publish: boolean) => {
    if (!title || !slug) {
      alert("Please enter a title and slug.");
      return;
    }

    setStatus("saving");

    const payload = {
      title,
      slug,
      type,
      excerpt: excerpt || title,
      content,
      read_time: estimatedReadTime,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      is_published: publish,
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from("writings")
          .upsert([payload], { onConflict: "slug" });
        if (error) throw error;
      } catch (err) {
        console.error("Supabase save error:", err);
      }
    } else {
      const savedDrafts = JSON.parse(
        localStorage.getItem("aylab_local_drafts") || "{}"
      );
      savedDrafts[slug] = payload;
      localStorage.setItem("aylab_local_drafts", JSON.stringify(savedDrafts));
    }

    setStatus("saved");
    setTimeout(() => setStatus("idle"), 2500);

    if (publish) {
      alert(`"${title}" published successfully!`);
      router.push("/admin");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      {/* Top action header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
        >
          ← Return to Studio
        </Link>

        <div className="flex items-center gap-4">
          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
            {wordCount} words · {estimatedReadTime} read
          </span>

          <button
            type="button"
            onClick={() => setIsPreview(!isPreview)}
            className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-[family-name:var(--font-headline)] text-xs font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--bg-raised)]"
          >
            {isPreview ? "Edit Mode" : "Preview"}
          </button>

          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={status === "saving"}
            className="rounded-lg border border-[var(--border)] px-3.5 py-1.5 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] disabled:opacity-50"
          >
            {status === "saving" ? "Saving..." : "Save Draft"}
          </button>

          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={status === "saving"}
            className="rounded-lg bg-[#C87A4B] px-4 py-1.5 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE] transition-colors hover:bg-[#E08A54] disabled:opacity-50"
          >
            Publish
          </button>
        </div>
      </div>

      {isPreview ? (
        /* Preview Mode */
        <article className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-8 md:p-12">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-[#C87A4B]/15 px-2.5 py-0.5 font-[family-name:var(--font-body)] text-xs font-medium text-[#E08A54]">
              {type}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--fg-muted)]">
              {estimatedReadTime} read
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-headline)] text-3xl font-extrabold tracking-tight text-[var(--fg)] md:text-5xl">
            {title || "Untitled Piece"}
          </h1>
          {excerpt && (
            <p className="mt-3 font-[family-name:var(--font-body)] text-base italic text-[var(--fg-muted)]">
              {excerpt}
            </p>
          )}
          <div
            className="prose mt-8"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </article>
      ) : (
        /* Drafting Mode */
        <div className="flex flex-col gap-6">
          {/* Metadata Controls */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]/60 p-5 sm:grid-cols-3">
            <div>
              <label className="block font-[family-name:var(--font-body)] text-xs font-medium text-[var(--fg-muted)]">
                Genre
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as WritingItem["type"])}
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-[family-name:var(--font-body)] text-xs text-[var(--fg)] outline-none focus:border-[#C87A4B]"
              >
                <option value="Essay">Essay</option>
                <option value="Poem">Poetry & Verse</option>
                <option value="Story">Short Story</option>
                <option value="Technical">Technical Breakdown</option>
                <option value="Note">Quick Note</option>
              </select>
            </div>

            <div>
              <label className="block font-[family-name:var(--font-body)] text-xs font-medium text-[var(--fg-muted)]">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="my-new-piece"
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--fg)] outline-none focus:border-[#C87A4B]"
              />
            </div>

            <div>
              <label className="block font-[family-name:var(--font-body)] text-xs font-medium text-[var(--fg-muted)]">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Engineering, Craft, Lagos"
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-[family-name:var(--font-body)] text-xs text-[var(--fg)] outline-none focus:border-[#C87A4B]"
              />
            </div>
          </div>

          {/* Title input */}
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Title of your piece..."
            className="w-full bg-transparent font-[family-name:var(--font-headline)] text-3xl font-extrabold tracking-tight text-[var(--fg)] placeholder-[var(--fg-muted)]/40 outline-none md:text-5xl"
          />

          {/* Excerpt input */}
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            placeholder="Short teaser / excerpt for preview cards..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] p-3 font-[family-name:var(--font-body)] text-xs text-[var(--fg)] placeholder-[var(--fg-muted)]/50 outline-none focus:border-[#C87A4B]"
          />

          {/* TipTap Substack-style Editor */}
          <WritingEditor
            content={content}
            onChange={setContent}
            placeholder={
              type === "Poem"
                ? "Let your lines fall into rhythm..."
                : "Begin crafting your thoughts here..."
            }
          />
        </div>
      )}
    </div>
  );
}

function EditorGate() {
  const { isAuthenticated } = useAdminAuth();

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)]">
          Passphrase required to enter publishing studio.
        </p>
        <Link
          href="/admin"
          className="rounded-lg bg-[#C87A4B] px-4 py-2 font-[family-name:var(--font-headline)] text-xs font-semibold text-[#F6F3EE]"
        >
          Unlock via Admin
        </Link>
      </div>
    );
  }

  return <EditorWorkspace />;
}

export default function AdminEditorClient() {
  return (
    <AdminAuthProvider>
      <EditorGate />
    </AdminAuthProvider>
  );
}
