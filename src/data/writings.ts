import { SUBSTACK_WRITINGS } from "./substack-writings";

export interface WritingItem {
  slug: string;
  title: string;
  type: "Essay" | "Poem" | "Story" | "Technical" | "Note";
  date: string;
  readTime: string;
  excerpt: string;
  content: string; // HTML or structured text
  tags?: string[];
  images?: string[];
}

export const WRITINGS: WritingItem[] = SUBSTACK_WRITINGS;
