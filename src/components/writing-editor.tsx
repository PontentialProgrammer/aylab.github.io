"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect } from "react";

interface WritingEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function WritingEditor({
  content,
  onChange,
  placeholder = "Start drafting your piece... speak your truth.",
}: WritingEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class:
          "prose focus:outline-none min-h-[450px] max-w-none text-[var(--fg)] font-[family-name:var(--font-body)] text-base leading-relaxed",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] transition-all">
      {/* Editorial Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] px-4 py-2.5">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-headline)] text-xs font-semibold transition-colors ${
            editor.isActive("bold")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs italic transition-colors ${
            editor.isActive("italic")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs line-through transition-colors ${
            editor.isActive("strike")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Strikethrough"
        >
          S
        </button>

        <div className="mx-1 h-4 w-px bg-[var(--border)]" />

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-headline)] text-xs font-semibold transition-colors ${
            editor.isActive("heading", { level: 2 })
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Heading 2"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-headline)] text-xs font-semibold transition-colors ${
            editor.isActive("heading", { level: 3 })
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Heading 3"
        >
          H3
        </button>

        <div className="mx-1 h-4 w-px bg-[var(--border)]" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs transition-colors ${
            editor.isActive("bulletList")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Bullet List"
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs transition-colors ${
            editor.isActive("orderedList")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Numbered List"
        >
          1. List
        </button>

        <div className="mx-1 h-4 w-px bg-[var(--border)]" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs transition-colors ${
            editor.isActive("blockquote")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Quote"
        >
          &ldquo; Quote
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`rounded px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs transition-colors ${
            editor.isActive("codeBlock")
              ? "bg-[#C87A4B] text-[#F6F3EE]"
              : "text-[var(--fg-muted)] hover:bg-[var(--border)] hover:text-[var(--fg)]"
          }`}
          title="Code Block"
        >
          &lt;/&gt; Code
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="rounded px-2.5 py-1 font-[family-name:var(--font-body)] text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--border)] hover:text-[var(--fg)]"
          title="Divider Line"
        >
          — Rule
        </button>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="rounded px-2 py-1 text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] disabled:opacity-30"
            title="Undo"
          >
            ↩
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="rounded px-2 py-1 text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] disabled:opacity-30"
            title="Redo"
          >
            ↪
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="p-6 md:p-8">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
