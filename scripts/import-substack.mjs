#!/usr/bin/env node
/**
 * Automated Substack Importer for AY.LAB
 *
 * Pulls all public posts + Substack Notes (including images) from a Substack profile,
 * downloads all images locally to `public/images/substack/`, rewrites HTML image URLs,
 * and generates `src/data/substack-writings.ts`.
 *
 * Usage:
 *   node scripts/import-substack.mjs
 *   node scripts/import-substack.mjs --handle=icarusdaeda
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const IMAGES_DIR = path.join(ROOT_DIR, "public", "images", "substack");
const OUTPUT_FILE = path.join(ROOT_DIR, "src", "data", "substack-writings.ts");

const args = process.argv.slice(2);
const handleArg = args.find((a) => a.startsWith("--handle="));
const HANDLE = handleArg ? handleArg.split("=")[1].replace(/^@/, "") : "icarusdaeda";

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  Accept: "application/json",
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function estimateReadTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min`;
}

function stripHtml(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Unwrap Substack CDN proxy URLs like:
 * https://substackcdn.com/image/fetch/$s_!V4IU!,f_auto,.../https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2F...
 */
function unwrapSubstackImageUrl(url) {
  if (!url) return url;
  const fetchMatch = url.match(/https:\/\/substackcdn\.com\/image\/fetch\/[^/]+\/(https?%3A.+)$/i);
  if (fetchMatch) {
    try {
      return decodeURIComponent(fetchMatch[1]);
    } catch {
      return url;
    }
  }
  return url;
}

function getExtFromUrl(url, contentType = "") {
  const cleanUrl = url.split("?")[0].split("#")[0];
  const extMatch = cleanUrl.match(/\.(png|jpe?g|webp|gif|svg|avif)$/i);
  if (extMatch) return `.${extMatch[1].toLowerCase()}`;
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("gif")) return ".gif";
  return ".jpg";
}

async function downloadImage(rawUrl, targetDir, baseName) {
  const url = unwrapSubstackImageUrl(rawUrl);
  if (!url || !url.startsWith("http")) return null;

  ensureDir(targetDir);

  // Check if a file with this baseName already exists
  const existing = fs
    .readdirSync(targetDir)
    .find((f) => f.startsWith(`${baseName}.`));
  if (existing) {
    return `/images/substack/${path.relative(IMAGES_DIR, path.join(targetDir, existing)).replace(/\\/g, "/")}`;
  }

  try {
    const res = await fetch(url, { headers: { "User-Agent": HEADERS["User-Agent"] } });
    if (!res.ok) {
      console.warn(`  [warn] Failed to download image (${res.status}): ${url}`);
      return null;
    }
    const contentType = res.headers.get("content-type") || "";
    const ext = getExtFromUrl(url, contentType);
    const filename = `${baseName}${ext}`;
    const filePath = path.join(targetDir, filename);
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    const rel = path.relative(IMAGES_DIR, filePath).replace(/\\/g, "/");
    return `/images/substack/${rel}`;
  } catch (err) {
    console.warn(`  [warn] Error downloading image ${url}:`, err.message);
    return null;
  }
}

/**
 * Clean Substack post HTML and download all embedded images locally.
 */
async function processPostHtml(html, slug) {
  if (!html) return "";

  const postImgDir = path.join(IMAGES_DIR, slug);
  let cleaned = html;

  // Remove Substack subscription widgets / empty buttons
  cleaned = cleaned.replace(
    /<div class="subscription-widget-wrap[\s\S]*?<\/div>\s*<\/div>/gi,
    ""
  );
  cleaned = cleaned.replace(
    /<div class="image-link-expand"[\s\S]*?<\/div>/gi,
    ""
  );

  // Simplify <picture>...</picture> to just its inner <img>
  cleaned = cleaned.replace(/<picture[^>]*>[\s\S]*?(<img[^>]+>)[\s\S]*?<\/picture>/gi, "$1");

  // Find all <img ... src="..."> and download them
  const imgRegex = /<img\b[^>]*>/gi;
  const matches = [...cleaned.matchAll(imgRegex)];

  let imgIndex = 1;
  for (const match of matches) {
    const imgTag = match[0];
    const srcMatch = imgTag.match(/\bsrc=["']([^"']+)["']/i);
    if (!srcMatch) continue;

    const originalSrc = srcMatch[1];
    const altMatch = imgTag.match(/\balt=["']([^"']*)["']/i);
    const altText = altMatch ? altMatch[1] : "";

    const localSrc = await downloadImage(
      originalSrc,
      postImgDir,
      `img-${imgIndex++}`
    );

    if (localSrc) {
      const replacementTag = `<img src="${localSrc}" alt="${escapeHtml(altText)}" loading="lazy" />`;
      cleaned = cleaned.replace(imgTag, replacementTag);
    }
  }

  // Strip srcset/sizes/data-attrs on remaining tags if any, and unwrap Substack image-link <a>
  cleaned = cleaned.replace(
    /<a[^>]*class="[^"]*image-link[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,
    "$1"
  );

  return cleaned.trim();
}

async function fetchPublicProfile(handle) {
  const url = `https://substack.com/api/v1/user/${handle}/public_profile`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
    throw new Error(`Failed to fetch profile for @${handle}: ${res.status}`);
  }
  return res.json();
}

async function fetchAllPosts(subdomain) {
  const allPosts = [];
  let cursor = null;

  while (true) {
    const url = new URL(`https://${subdomain}.substack.com/api/v1/archive`);
    url.searchParams.set("sort", "new");
    url.searchParams.set("limit", "12");
    if (cursor) url.searchParams.set("cursor", cursor);

    const res = await fetch(url.toString(), { headers: HEADERS });
    if (!res.ok) {
      throw new Error(`Archive fetch failed: ${res.status}`);
    }
    const data = await res.json();
    const posts = data.posts || [];
    if (posts.length === 0) break;

    allPosts.push(...posts);
    if (!data.nextCursor) break;
    cursor = data.nextCursor;
  }

  // Fetch full body_html for each post
  const detailed = [];
  for (const post of allPosts) {
    const postUrl = `https://${subdomain}.substack.com/api/v1/posts/${post.slug}`;
    const res = await fetch(postUrl, { headers: HEADERS });
    if (!res.ok) {
      console.warn(`  [warn] Could not fetch post ${post.slug}: ${res.status}`);
      continue;
    }
    const fullPost = await res.json();
    detailed.push(fullPost);
  }

  return detailed;
}

async function fetchAllNotes(userId) {
  const allItems = [];
  let cursor = null;
  let page = 0;

  while (page < 30) {
    const url = new URL(
      `https://substack.com/api/v1/reader/feed/profile/${userId}`
    );
    url.searchParams.append("types[]", "note");
    if (cursor) url.searchParams.set("cursor", cursor);

    const res = await fetch(url.toString(), { headers: HEADERS });
    if (!res.ok) {
      console.warn(`  [warn] Notes fetch stopped at page ${page}: ${res.status}`);
      break;
    }
    const data = await res.json();
    const items = data.items || [];
    if (items.length === 0) break;

    allItems.push(...items);
    if (!data.nextCursor) break;
    cursor = data.nextCursor;
    page++;
  }

  return allItems;
}

function inferPostType(post) {
  const text = `${post.title || ""} ${post.subtitle || ""}`.toLowerCase();
  const tags = (post.postTags || []).map((t) => (t.name || t).toLowerCase());
  if (tags.includes("poem") || tags.includes("poetry") || text.includes("poem")) {
    return "Poem";
  }
  if (tags.includes("story") || tags.includes("fiction")) {
    return "Story";
  }
  if (tags.includes("technical") || tags.includes("engineering") || tags.includes("code")) {
    return "Technical";
  }
  return "Essay";
}

async function main() {
  console.log(`\nFetching Substack profile for @${HANDLE}...`);
  const profile = await fetchPublicProfile(HANDLE);
  const userId = profile.id;
  const primaryPub =
    profile.publicationUsers?.find((p) => p.is_primary)?.publication ||
    profile.publicationUsers?.[0]?.publication;
  const subdomain = primaryPub?.subdomain || HANDLE;

  console.log(`Found: ${profile.name} (ID: ${userId}, Subdomain: ${subdomain})`);

  const items = [];

  // 1. Import Posts
  console.log(`\nFetching posts from ${subdomain}.substack.com...`);
  const posts = await fetchAllPosts(subdomain);
  console.log(`Found ${posts.length} posts.`);

  for (const post of posts) {
    console.log(`  Processing post: ${post.title}`);
    let html = await processPostHtml(post.body_html || "", post.slug);

    // Download cover image if it isn't already in the post body
    if (post.cover_image && !html.includes("/images/substack/")) {
      const localCover = await downloadImage(
        post.cover_image,
        path.join(IMAGES_DIR, post.slug),
        "cover"
      );
      if (localCover) {
        html = `<figure><img src="${localCover}" alt="${escapeHtml(post.title)}" loading="lazy" /></figure>\n${html}`;
      }
    }

    const plain = stripHtml(html);
    const tags = (post.postTags || [])
      .map((t) => t.name || t)
      .filter(Boolean);
    if (!tags.includes("Substack")) tags.push("Substack");

    items.push({
      slug: post.slug,
      title: post.title,
      type: inferPostType(post),
      date: formatDate(post.post_date),
      readTime: estimateReadTime(plain),
      excerpt:
        post.subtitle ||
        post.description ||
        post.truncated_body_text ||
        plain.slice(0, 160),
      tags,
      content: html,
      _sortDate: new Date(post.post_date).getTime(),
    });
  }

  // 2. Import Notes + Pictures
  console.log(`\nFetching Substack Notes for user ${userId}...`);
  const rawNotes = await fetchAllNotes(userId);
  console.log(`Found ${rawNotes.length} feed items.`);

  let noteCount = 0;
  for (const item of rawNotes) {
    const comment = item.comment;
    if (!comment) continue;

    // Only keep notes authored by this user
    if (comment.user_id && comment.user_id !== userId) continue;

    const bodyText = (comment.body || "").trim();
    const attachments = comment.attachments || [];
    const imageAttachments = attachments.filter(
      (a) => a.type === "image" && (a.imageUrl || a.image?.src)
    );

    // Skip empty restacks with no comment and no images
    if (!bodyText && imageAttachments.length === 0) continue;
    // Skip pure "post" restacks with short 1-line comments unless they have images
    const isPostRestack =
      attachments.some((a) => a.type === "post") && imageAttachments.length === 0;
    if (isPostRestack && bodyText.length < 40) continue;

    noteCount++;
    const slug = `note-${comment.id}`;
    const noteImgDir = path.join(IMAGES_DIR, "notes", String(comment.id));

    const parts = [];
    if (bodyText) {
      const paragraphs = bodyText
        .split(/\n{2,}/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br />")}</p>`);
      parts.push(...paragraphs);
    }

    const localImages = [];
    let imgIdx = 1;
    for (const att of imageAttachments) {
      const imgUrl = att.imageUrl || att.image?.src;
      const localImg = await downloadImage(
        imgUrl,
        noteImgDir,
        `note-${imgIdx++}`
      );
      if (localImg) {
        localImages.push(localImg);
        parts.push(
          `<figure><img src="${localImg}" alt="Substack note image" loading="lazy" /></figure>`
        );
      }
    }

    const firstLine = bodyText.split("\n")[0]?.trim() || "";
    const title =
      firstLine.length > 0 && firstLine.length <= 70
        ? firstLine
        : firstLine.length > 70
          ? `${firstLine.slice(0, 67)}...`
          : `Note — ${formatDate(comment.date)}`;

    const isPoemContent = /poetry|poem|^day\s*\d+/i.test(bodyText);
    const hasPoemPicture = isPoemContent && localImages.length > 0;
    const sentenceCount = bodyText
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter(Boolean).length;
    const isShortRambling =
      !isPoemContent && (sentenceCount <= 2 || bodyText.length <= 260);

    const noteType = hasPoemPicture || isPoemContent ? "Poem" : "Note";
    const noteTags = ["Substack"];
    if (hasPoemPicture || isPoemContent) {
      noteTags.push("Poetry", "Poem Note");
    } else if (isShortRambling) {
      noteTags.push("Short Ramblings", "Notes");
    } else {
      noteTags.push("Notes");
    }

    console.log(
      `  Processing ${noteType.toLowerCase()} ${comment.id}: "${title}" (${localImages.length} image(s))`
    );

    items.push({
      slug,
      title,
      type: noteType,
      date: formatDate(comment.date),
      readTime: estimateReadTime(bodyText || "image"),
      excerpt:
        bodyText.length > 160
          ? `${bodyText.slice(0, 157)}...`
          : bodyText || "Visual note from Substack.",
      tags: noteTags,
      ...(localImages.length > 0 ? { images: localImages } : {}),
      content: parts.join("\n"),
      _sortDate: new Date(comment.date).getTime(),
    });
  }

  // Sort newest first and strip internal _sortDate
  items.sort((a, b) => b._sortDate - a._sortDate);
  const cleanItems = items.map(({ _sortDate, ...rest }) => rest);

  // Write generated TypeScript file
  const fileContent = `// AUTO-GENERATED by scripts/import-substack.mjs — do not edit manually.
// Re-run \`npm run import:substack\` to sync new Substack posts and notes.

import type { WritingItem } from "./writings";

export const SUBSTACK_WRITINGS: WritingItem[] = ${JSON.stringify(cleanItems, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, fileContent, "utf8");
  console.log(
    `\nDone! Imported ${posts.length} posts and ${noteCount} notes into src/data/substack-writings.ts`
  );
  console.log(`Images saved under public/images/substack/\n`);
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
