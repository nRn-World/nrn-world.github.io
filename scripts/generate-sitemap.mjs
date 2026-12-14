import { writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { loadSeoProjects, SITE } from './lib/seo-projects.mjs';
import { NEW_GUIDES } from './lib/new-guides-content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const projects = loadSeoProjects();
const today = new Date().toISOString().slice(0, 10);

const staticPages = [
  { loc: `${SITE.origin}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
  { loc: `${SITE.origin}/guides/`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
  { loc: `${SITE.origin}/nodnummer-europa/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE.origin}/parkering-stockholm/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE.origin}/no-download-button/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE.origin}/sign-up-without-real-email/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE.origin}/hide-bookmarks-chrome/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE.origin}/sticky-note-on-a-webpage/`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
  ...NEW_GUIDES.map((g) => ({
    loc: `${SITE.origin}/${g.slug}/`,
    lastmod: today,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  { loc: `${SITE.origin}/about/`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
  { loc: `${SITE.origin}/contact/`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
  { loc: `${SITE.origin}/terms/`, lastmod: today, changefreq: 'yearly', priority: '0.4' },
  { loc: `${SITE.origin}/privacy/`, lastmod: today, changefreq: 'yearly', priority: '0.4' },
];

// Canonical /p/<slug>/ product pages only — no duplicate root /AppName/ URLs.
const seen = new Set(staticPages.map((u) => u.loc));
const productPages = [];
for (const p of projects) {
  const loc = `${SITE.origin}/p/${p.slug}/`;
  if (seen.has(loc)) continue;
  seen.add(loc);
  productPages.push({
    loc,
    lastmod: p.releaseDate || today,
    changefreq: 'weekly',
    priority: '0.8',
  });
}

const urls = [...staticPages, ...productPages];

const body = urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), xml, 'utf8');
console.log(`Wrote sitemap.xml with ${urls.length} canonical URLs`);

writeFileSync(join(root, 'public/sitemap-pages.xml'), xml, 'utf8');
console.log(`Wrote sitemap-pages.xml with ${urls.length} canonical URLs`);

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE.origin}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

writeFileSync(join(root, 'public/sitemap-index.xml'), indexXml, 'utf8');
console.log('Wrote sitemap-index.xml');
