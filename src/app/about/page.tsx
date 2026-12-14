import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, what I do, and what I care about.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-4 h-0.5 w-10 bg-[#C87A4B]" />
        <h1 className="font-[family-name:var(--font-headline)] text-3xl font-bold tracking-tight text-[var(--fg)] md:text-5xl">
          About
        </h1>
      </div>

      {/* Content */}
      <div className="prose">
        <p>
          I&apos;m <strong>Ayotomiwa Oyewumi</strong> — an engineer, builder, and
          writer based in Lagos, Nigeria. My technical focus centers on applied
          machine learning, embedded systems, and distributed web platforms.
        </p>

        <p>
          I view software engineering and writing as twin disciplines of
          distillation: in both, the challenge is taking sprawling complexity and
          reducing it until only the clear, necessary truth remains.
        </p>

        <h2>Engineering Focus</h2>

        <p>
          My toolkit spans C++, Python, TypeScript, Node.js, Next.js, and ML
          frameworks (TensorFlow, PyTorch, Hugging Face transformers). I&apos;ve
          engineered NLP summarizers, edge computer-vision models, and full-stack
          developer platforms.
        </p>

        <h2>Writing Practice</h2>

        <p>
          Writing gives shape to thought. On this site, you&apos;ll find longform
          essays analyzing software craft, poems reflecting the sensory texture
          of Lagos, and occasional short fiction.
        </p>

        <hr />

        <p>
          Open to technical collaborations, research discussions, and interesting
          problems. Reach out on{" "}
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          ,{" "}
          <a href="https://github.com/PontentialProgrammer" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          , or{" "}
          <a href="https://substack.com/@icarusdaeda" target="_blank" rel="noopener noreferrer">
            Substack
          </a>
          .
        </p>
      </div>
    </div>
  );
}
