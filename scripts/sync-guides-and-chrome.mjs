import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NEW_GUIDES } from './lib/new-guides-content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

const ADSENSE_TAGS = `    <meta name="google-adsense-account" content="ca-pub-2518752253653498" />
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2518752253653498"
      crossorigin="anonymous"
    ></script>`;

function headerHtml(active = 'guides') {
  const cur = (k) => (active === k ? ' aria-current="page"' : '');
  return `    <header class="site-header">
      <div class="site-header__inner">
        <a class="site-brand" href="/">
          <img src="/logo-v4.webp" alt="nRnWorld logo" width="44" height="44" />
          <span class="site-brand__text">n<span class="site-brand__r">R</span>nWorld</span>
        </a>
        <nav class="site-nav" aria-label="Main navigation">
          <a href="/"${cur('home')}>Projects</a>
          <a href="/guides/"${cur('guides')}>Guides</a>
          <a href="/SecretPrompts/">SecretPrompts</a>
          <a href="/about/"${cur('about')}>About</a>
          <a href="/contact/"${cur('contact')}>Contact</a>
        </nav>
      </div>
    </header>`;
}

const FOOTER_HTML = `    <footer class="site-footer">
      <div class="site-footer__inner">
        <span>© 2026 nRnWorld</span>
        <nav class="site-footer__links" aria-label="Footer navigation">
          <a href="/">Projects</a>
          <a href="/guides/">Guides</a>
          <a href="/about/">About</a>
          <a href="/contact/">Contact</a>
          <a href="/terms/">Terms</a>
          <a href="/privacy/">Privacy</a>
          <a href="https://github.com/nRn-World" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>`;

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 1. Upgrade the 6 existing guides with shared header, footer, site-chrome.css, and AdSense tags
const EXISTING_GUIDES = [
  {
    dir: 'nodnummer-europa',
    productUrl: '/p/globalemergency/',
    productName: 'GLOBAL_EMERGENCY',
    lang: 'sv',
    title: 'Nödnummer i Europa – 112 och lokala nummer',
    category: 'Travel & Safety',
    summary: 'Komplett översikt över polis, ambulans och brandkår i 40 europeiska länder samt när 112 gäller.',
  },
  {
    dir: 'parkering-stockholm',
    productUrl: '/p/parkisthlm/',
    productName: 'ParkiSthlm',
    lang: 'sv',
    title: 'Gatuparkering i Stockholm – Taxa 1 till 5 förklarad',
    category: 'Stockholm & Mobility',
    summary: 'Praktisk guide till Stockholms fem parkeringstaxor, avgiftstider, boendeparkering och vanliga regler.',
  },
  {
    dir: 'no-download-button',
    productUrl: '/p/flashvideodownloader/',
    productName: 'FlashVideoDownloader',
    lang: 'en',
    title: 'How to Save Open Web Videos When There Is No Download Button',
    category: 'Browser Workflows',
    summary: 'How HTML5 MP4, WEBM, and open HLS streams work in Chrome, and how to archive videos you own or have rights to save.',
    lawfulNotice:
      'Lawful Use Notice: Only download or archive videos that you own, created, or have explicit permission to save (such as Creative Commons or your own hosted media). Do not download copyrighted content without rights or attempt to bypass DRM.',
  },
  {
    dir: 'sign-up-without-real-email',
    productUrl: '/p/autoaccountmaker/',
    productName: 'AutoAccountMaker',
    lang: 'en',
    title: 'How to Test Signups and Protect Your Primary Inbox Safely',
    category: 'Privacy & QA',
    summary: 'When disposable email addresses and email aliases make sense for QA testing and spam control, and when not to use them.',
    lawfulNotice:
      'Lawful Use Notice: Use temporary email addresses and form helpers only for legitimate QA testing or personal inbox privacy on services whose Terms of Service permit them. Never create accounts to evade bans, abuse free trials, or violate site rules.',
  },
  {
    dir: 'hide-bookmarks-chrome',
    productUrl: '/p/privatelinksaver/',
    productName: 'PrivateLinkSaver',
    lang: 'en',
    title: 'How to Hide and Password-Protect Bookmarks in Chrome',
    category: 'Browser Privacy',
    summary: 'Built-in Chrome shortcuts plus local password-locked bookmark vaults for shared workstations and screen sharing.',
  },
  {
    dir: 'sticky-note-on-a-webpage',
    productUrl: '/p/notepin/',
    productName: 'NotePin',
    lang: 'en',
    title: 'How to Pin Persistent Sticky Notes to Any Webpage',
    category: 'Productivity',
    summary: 'Keep offline research reminders, review notes, and checklists anchored to specific URLs without cloud accounts.',
  },
];

for (const g of EXISTING_GUIDES) {
  const filePath = join(pub, g.dir, 'index.html');
  let html = readFileSync(filePath, 'utf8');

  if (!html.includes('/site-chrome.css')) {
    html = html.replace('</head>', `    <link rel="stylesheet" href="/site-chrome.css?v=2" />\n  </head>`);
  }
  if (!html.includes('ca-pub-2518752253653498')) {
    html = html.replace('</head>', `${ADSENSE_TAGS}\n  </head>`);
  }

  // Replace minimal <header>...</header> with shared site-header
  html = html.replace(/<header[\s\S]*?<\/header>/i, headerHtml('guides'));

  // Ensure shared site-header sits right inside <body> (outside narrow .wrap) if currently inside .wrap
  if (html.includes('<div class="wrap">\r\n      <header class="site-header">') || html.includes('<div class="wrap">\n      <header class="site-header">')) {
    html = html.replace(/<div class="wrap">\s*(<header class="site-header">[\s\S]*?<\/header>)/, '$1\n    <div class="wrap">');
  }

  // Add lawful-use callout if specified and not yet present
  if (g.lawfulNotice && !html.includes('Lawful Use Notice:')) {
    html = html.replace(
      /<\/h1>/i,
      `</h1>\n        <div class="callout callout--warn"><strong>${esc(g.lawfulNotice)}</strong></div>`
    );
  }

  // Ensure link to related product page is present before </main>
  if (!html.includes(g.productUrl)) {
    const label = g.lang === 'sv' ? `Läs mer om ${g.productName} på nRnWorld` : `View ${g.productName} product page on nRnWorld`;
    html = html.replace(
      /<\/main>/i,
      `        <div class="callout"><p><a href="${g.productUrl}"><strong>${esc(label)} →</strong></a> · <a href="/guides/">All nRnWorld Guides</a></p></div>\n      </main>`
    );
  }

  // Replace minimal <footer>...</footer> with shared site-footer outside .wrap
  html = html.replace(/<footer[\s\S]*?<\/footer>\s*<\/div>/i, `</div>\n${FOOTER_HTML}`);
  if (!html.includes('class="site-footer"')) {
    html = html.replace(/<\/body>/i, `${FOOTER_HTML}\n  </body>`);
  }

  writeFileSync(filePath, html, 'utf8');
  console.log(`Upgraded existing guide: /${g.dir}/`);
}

// 2. Generate the 6 new substantial original guides
for (const g of NEW_GUIDES) {
  const canonical = `https://nrnworld.one/${g.slug}/`;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    url: canonical,
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    author: { '@type': 'Organization', name: 'nRnWorld', url: 'https://nrnworld.one/' },
    publisher: { '@type': 'Organization', name: 'nRnWorld', url: 'https://nrnworld.one/' },
  };

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(g.title)} | nRnWorld</title>
    <meta name="description" content="${esc(g.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#000000" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico?v=4" />
    <link rel="stylesheet" href="/site-chrome.css?v=2" />
${ADSENSE_TAGS}
    <script type="application/ld+json">${JSON.stringify(pageSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  </head>
  <body>
${headerHtml('guides')}

    <main class="page-wrap">
      <p style="font-size: 0.85rem; color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">
        <a href="/guides/" style="text-decoration: none;">Guides</a> · ${esc(g.category)}
      </p>
      <h1>${esc(g.title)}</h1>
      <p class="lead">${esc(g.lead)}</p>
      <p class="meta-bar">Published by nRnWorld · Updated December 14, 2026 · Related tool: <a href="${g.relatedProduct.url}">${esc(g.relatedProduct.name)}</a></p>

      <h2>The Problem</h2>
      <p>${esc(g.problem)}</p>

      <h2>Step-by-Step Solution</h2>
      <ol>
${g.steps.map((s) => `        <li>${esc(s)}</li>`).join('\n')}
      </ol>

      <div class="callout">
        <h3>Related nRnWorld Tool: ${esc(g.relatedProduct.name)}</h3>
        <p>Want to put this workflow into practice? Read the full documentation, features, and limitations on the <a href="${g.relatedProduct.url}"><strong>${esc(g.relatedProduct.name)} product page →</strong></a>.</p>
      </div>

      <h2>Limitations &amp; Things to Watch Out For</h2>
      <ul>
${g.limitations.map((l) => `        <li>${esc(l)}</li>`).join('\n')}
      </ul>

      <div class="callout callout--warn">
        <h3>Privacy &amp; Lawful Use</h3>
        <p style="margin-bottom: 0;">${esc(g.privacyNote)}</p>
      </div>

      <h2>Frequently Asked Questions</h2>
${g.faq
  .map(
    (item, idx) => `      <details${idx === 0 ? ' open' : ''}>
        <summary>${esc(item.q)}</summary>
        <p>${esc(item.a)}</p>
      </details>`
  )
  .join('\n')}

      <p style="margin-top: 2em;"><a class="btn btn--ghost" href="/guides/">← Browse all nRnWorld Guides</a></p>
    </main>

${FOOTER_HTML}
  </body>
</html>
`;

  const targetDir = join(pub, g.slug);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated new guide: /${g.slug}/`);
}

// 3. Generate /guides/ hub page listing all 12 guides
const allGuidesForHub = [
  ...EXISTING_GUIDES.map((g) => ({
    url: `/${g.dir}/`,
    title: g.title,
    category: g.category,
    lang: g.lang,
    summary: g.summary,
  })),
  ...NEW_GUIDES.map((g) => ({
    url: `/${g.slug}/`,
    title: g.title,
    category: g.category,
    lang: 'en',
    summary: g.description,
  })),
];

const guidesHubHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Guides &amp; Tutorials – nRnWorld</title>
    <meta
      name="description"
      content="12 original step-by-step guides by nRnWorld covering browser privacy, Windows security, Stockholm street parking, European emergency numbers, audio playback, and AI prompting."
    />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#000000" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <link rel="canonical" href="https://nrnworld.one/guides/" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico?v=4" />
    <link rel="stylesheet" href="/site-chrome.css?v=2" />
${ADSENSE_TAGS}
  </head>
  <body>
${headerHtml('guides')}

    <main class="page-wrap page-wrap--wide">
      <h1>nRnWorld Guides &amp; Tutorials</h1>
      <p class="lead">
        Practical, original step-by-step guides connected to nRnWorld tools. Every guide explains the underlying
        problem, concrete steps, known limitations, and privacy or lawful-use notes.
      </p>
      <p class="meta-bar">${allGuidesForHub.length} published guides · Maintained by nRnWorld</p>

      <div class="grid-cards">
${allGuidesForHub
  .map(
    (g) => `        <a class="guide-card" href="${g.url}">
          <span class="guide-card__tag">${esc(g.category)} · ${g.lang.toUpperCase()}</span>
          <h2 class="guide-card__title" style="border:none; margin:0; padding:0; font-size:1.08rem;">${esc(g.title)}</h2>
          <p class="guide-card__desc">${esc(g.summary)}</p>
        </a>`
  )
  .join('\n')}
      </div>
    </main>

${FOOTER_HTML}
  </body>
</html>
`;

mkdirSync(join(pub, 'guides'), { recursive: true });
writeFileSync(join(pub, 'guides', 'index.html'), guidesHubHtml, 'utf8');
console.log(`Generated /guides/ index with ${allGuidesForHub.length} guides`);
