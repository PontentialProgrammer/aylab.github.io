import { WRITINGS } from "@/data/writings";

export const dynamic = "force-static";

export async function GET() {
  const siteUrl = "https://aylab.dev";

  const rssItems = WRITINGS.map((piece) => {
    return `
    <item>
      <title><![CDATA[${piece.title}]]></title>
      <link>${siteUrl}/writing/${piece.slug}</link>
      <guid>${siteUrl}/writing/${piece.slug}</guid>
      <description><![CDATA[${piece.excerpt}]]></description>
      <category>${piece.type}</category>
    </item>`;
  }).join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AY.LAB — Writings</title>
    <link>${siteUrl}</link>
    <description>Essays, poems, stories, and engineering reflections by Ayotomiwa Oyewumi.</description>
    <language>en-US</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
