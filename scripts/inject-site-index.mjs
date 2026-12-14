/**
 * Inject a crawlable index into the hub's static HTML.
 *
 * The React app renders the project list client-side, so the HTML Googlebot
 * gets first contains no links at all. This adds real <a href> links to every
 * project page and every live app (which lives on its own GitHub Pages site).
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { loadSeoProjects, SITE } from './lib/seo-projects.mjs';
import { NEW_GUIDES } from './lib/new-guides-content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const projects = loadSeoProjects();

function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const appUrls = [
  ...new Set(
    projects
      .map((p) => p.liveDemoUrl)
      .filter((u) => typeof u === 'string' && u.startsWith(`${SITE.origin}/`)),
  ),
];

const appItems = projects
  .filter((p) => p.liveDemoUrl && appUrls.includes(p.liveDemoUrl))
  .map((p) => `<li><a href="${esc(p.liveDemoUrl)}">${esc(p.name)}</a> – ${esc(p.tagline)}</li>`)
  .join('');

const projectItems = projects
  .map((p) => `<li><a href="/p/${p.slug}/">${esc(p.name)}</a> – ${esc(p.tagline)}</li>`)
  .join('');

const guideLinks = [
  { url: '/guides/', title: 'All nRnWorld Guides & Tutorials' },
  { url: '/nodnummer-europa/', title: 'Nödnummer i Europa – 112 och lokala nummer' },
  { url: '/parkering-stockholm/', title: 'Gatuparkering i Stockholm – Taxa 1 till 5 förklarad' },
  { url: '/no-download-button/', title: 'How to Save Open Web Videos When There Is No Download Button' },
  { url: '/sign-up-without-real-email/', title: 'How to Test Signups and Protect Your Primary Inbox Safely' },
  { url: '/hide-bookmarks-chrome/', title: 'How to Hide and Password-Protect Bookmarks in Chrome' },
  { url: '/sticky-note-on-a-webpage/', title: 'How to Pin Persistent Sticky Notes to Any Webpage' },
  ...NEW_GUIDES.map((g) => ({ url: `/${g.slug}/`, title: g.title })),
];

const block = `
      <p>nRnWorld is an independent software hub and technical guide library offering ${projects.length} browser extensions, Windows desktop utilities, web applications, and browser games. Every tool is documented with step-by-step instructions, limitations, privacy notes, and direct links to official GitHub releases or browser web stores.</p>
      <nav aria-label="Primary links">
        <a href="/guides/">Guides</a> · <a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/terms/">Terms</a> · <a href="/privacy/">Privacy</a> · <a href="/SecretPrompts/">SecretPrompts</a>
      </nav>
      <h2>Original Guides</h2>
      <ul>${guideLinks.map((g) => `<li><a href="${g.url}">${esc(g.title)}</a></li>`).join('')}</ul>
      <h2>All Projects</h2>
      <ul>${projectItems}</ul>`;

/**
 * The placeholder lives inside <div class="static-site-index"> so the block is
 * hidden for anyone with JS (see the .js .static-site-index rule in index.html)
 * and only ever shown to crawlers / no-JS visitors. Without that wrapper the
 * raw text was painted for a moment on every visit before React took over.
 */
const rootRe =
  /(<div id="root">\s*(?:<div class="boot-screen"[\s\S]*?<\/div>\s*)?<div class="static-site-index">\s*<main>\s*<h1>[^<]*<\/h1>)([\s\S]*?)(<\/main>)/;

let changed = 0;
const unguarded = [];

for (const file of ['index.html']) {
  const path = join(dist, file);
  if (!existsSync(path)) continue;
  const html = readFileSync(path, 'utf8');
  if (!rootRe.test(html)) {
    console.warn(`inject-site-index: no root placeholder in ${file}`);
    continue;
  }
  const next = html.replace(rootRe, (_, open, _inner, close) => `${open}${block}${close}`);
  // Never ship crawlable text that the browser would paint before React mounts.
  if (!next.includes('.js .static-site-index')) {
    unguarded.push(file);
  }
  writeFileSync(path, next, 'utf8');
  changed += 1;
}

if (unguarded.length) {
  console.error(
    `inject-site-index: ${unguarded.join(', ')} is missing the ".js .static-site-index" ` +
      'hide rule from index.html — the raw SEO text would flash on every page load. ' +
      'Restore that <style> rule before deploying.',
  );
  process.exitCode = 1;
}

console.log(`Injected static site index into ${changed} page(s): ${appUrls.length} apps, ${projects.length} projects`);
