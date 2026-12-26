# Discovery / SEO maintenance

Added 2026-12-26 (audit items 1, 2, 3, 5, 6).

## How per-article share previews work
`article.html` and `notes.html` are JS shells, so social scrapers would all see
the same generic title. Each research article and glossary term therefore has
a static shell copy with its own title/description/Open Graph tags:
`research/<slug>.html` and `notes/<slug>.html`. Vercel serves the file at the
clean URL before the rewrite in `vercel.json`, and the shell JS reads the slug
from the pathname, so behavior is identical.

When publishing a new article or term:
1. Add the post to `_admin/posts/index.json` with `hook`, `description`,
   `readingTime`, and `takeaways` (English-first).
2. Copy `article.html` to `research/<slug>.html` and set its `<title>`,
   description, `og:*`, `twitter:*`, and canonical to the article's.
   Same for new terms from `notes.html` into `notes/<slug>.html`.
3. Add the URL to `sitemap.xml` and the item to `feed.xml`.
4. Give every glossary term an explicit `research` link in
   `assets/glossary-data.v3.js` pointing at its most relevant article.

## Analytics
`assets/analytics.js` loads Vercel Web Analytics and sends scroll-depth
(25/50/75/100%) and outbound-click events. One-time setup: enable
**Web Analytics** in the Vercel project dashboard (no new account; the site
already deploys on Vercel). Custom events require Vercel Pro; pageviews work
on Hobby.

## References
Every research article ends with a `## References` section. Draft memos must
never ship; verify figures against the linked sources before publishing and
label valuations with their as-of date.

Run python scripts/cards.py (Pillow) then node scripts/prerender.cjs after changes.
This refreshes social PNGs and indexable English content in the existing shells.
Top 30 Unicorns uses its own template. Recalculate the tagged share when the list changes.

If the Vercel Analytics script fails to load, assets/readership.js sends
allowlisted events to /api/read. Filter Vercel runtime logs for readership.
view counts page loads, visible_30s counts visible tabs for 30 seconds,
half and near_end require reaching 50% after 30s or 90% after 60s respectively.
note_to_essay and rss_click count the first link click per page.
These are estimates, not unique readers or subscriptions. Log retention depends
on the plan. When native analytics loads, its scroll and outbound events replace
the fallback. Use utm_source=instagram, threads, x or newsletter on shared links.
