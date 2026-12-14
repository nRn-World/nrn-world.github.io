export interface GuideSummary {
  slug: string;
  url: string;
  title: string;
  category: string;
  language: 'en' | 'sv';
  summary: string;
  relatedProjectIds: string[];
}

export const GUIDES_CATALOG: readonly GuideSummary[] = [
  {
    slug: 'nodnummer-europa',
    url: '/nodnummer-europa/',
    title: 'Nödnummer i Europa – 112 och lokala nummer',
    category: 'Travel & Safety',
    language: 'sv',
    summary: 'Komplett översikt över polis, ambulans och brandkår i 40 europeiska länder samt när 112 gäller.',
    relatedProjectIds: ['global-emergency'],
  },
  {
    slug: 'parkering-stockholm',
    url: '/parkering-stockholm/',
    title: 'Gatuparkering i Stockholm – Taxa 1 till 5 förklarad',
    category: 'Stockholm & Mobility',
    language: 'sv',
    summary: 'Praktisk guide till Stockholms fem parkeringstaxor, avgiftstider, boendeparkering och vanliga regler.',
    relatedProjectIds: ['parkisthlm'],
  },
  {
    slug: 'no-download-button',
    url: '/no-download-button/',
    title: 'How to Save Open Web Videos When There Is No Download Button',
    category: 'Browser Workflows',
    language: 'en',
    summary: 'How HTML5 MP4, WEBM, and open HLS streams work in Chrome, and how to archive videos you own or have rights to save.',
    relatedProjectIds: ['flash-video-downloader'],
  },
  {
    slug: 'sign-up-without-real-email',
    url: '/sign-up-without-real-email/',
    title: 'How to Test Signups and Protect Your Primary Inbox Safely',
    category: 'Privacy & QA',
    language: 'en',
    summary: 'When disposable email addresses and email aliases make sense for QA testing and spam control, and when not to use them.',
    relatedProjectIds: ['auto-account-maker'],
  },
  {
    slug: 'hide-bookmarks-chrome',
    url: '/hide-bookmarks-chrome/',
    title: 'How to Hide and Password-Protect Bookmarks in Chrome',
    category: 'Browser Privacy',
    language: 'en',
    summary: 'Built-in Chrome shortcuts plus local password-locked bookmark vaults for shared workstations and screen sharing.',
    relatedProjectIds: ['private-link-saver'],
  },
  {
    slug: 'sticky-note-on-a-webpage',
    url: '/sticky-note-on-a-webpage/',
    title: 'How to Pin Persistent Sticky Notes to Any Webpage',
    category: 'Productivity',
    language: 'en',
    summary: 'Keep offline research reminders, review notes, and checklists anchored to specific URLs without cloud accounts.',
    relatedProjectIds: ['note-pin'],
  },
  {
    slug: 'guides/inspect-github-repository-safely',
    url: '/guides/inspect-github-repository-safely/',
    title: 'How to Evaluate an Open-Source GitHub Repository Before Installing',
    category: 'Developer Tools',
    language: 'en',
    summary: 'A practical checklist for reading licenses, commit cadence, dependencies, and release artifacts locally.',
    relatedProjectIds: ['github-repo-analyzer', 'bugraider'],
  },
  {
    slug: 'guides/lock-windows-pc-with-bluetooth',
    url: '/guides/lock-windows-pc-with-bluetooth/',
    title: 'How to Auto-Lock a Windows PC Using Bluetooth Proximity',
    category: 'Windows Security',
    language: 'en',
    summary: 'Compare Windows Dynamic Lock with lightweight tray utilities, range calibration, and common Bluetooth pitfalls.',
    relatedProjectIds: ['bluetooth-safety-lock', 'windows-smart-taskbar'],
  },
  {
    slug: 'guides/website-seo-security-audit-checklist',
    url: '/guides/website-seo-security-audit-checklist/',
    title: 'Technical Website Audit Checklist: SEO, Headers, and Core Web Vitals',
    category: 'Web Quality',
    language: 'en',
    summary: 'How to verify canonical tags, sitemaps, HTTP 404 responses, CSP headers, and mobile readability before launch.',
    relatedProjectIds: ['site-scanner-pro', 'ribegatan'],
  },
  {
    slug: 'guides/gapless-audio-playback-windows',
    url: '/guides/gapless-audio-playback-windows/',
    title: 'How Gapless Audio Playback Works on Windows (and Why Tracks Click)',
    category: 'Desktop Audio',
    language: 'en',
    summary: 'Understand MP3 encoder padding, FLAC frame boundaries, and how to build seamless mixes without silence gaps.',
    relatedProjectIds: ['doggy-player', 'nobreak-audio-builder'],
  },
  {
    slug: 'guides/group-walking-challenges-without-gps',
    url: '/guides/group-walking-challenges-without-gps/',
    title: 'How to Run a Group Step Challenge Without Sharing GPS Location',
    category: 'Privacy & Health',
    language: 'en',
    summary: 'Why step counts do not require live maps, and how phone health stores and Bluetooth sync protect participants.',
    relatedProjectIds: ['step-by-step'],
  },
  {
    slug: 'guides/write-better-ai-image-prompts',
    url: '/guides/write-better-ai-image-prompts/',
    title: 'How to Structure Repeatable AI Image Prompts Without Brand Clichés',
    category: 'AI & Creative',
    language: 'en',
    summary: 'A clear framework for subject, lighting, lens, composition, and aspect ratio across Midjourney, Gemini, and DALL-E.',
    relatedProjectIds: ['secret-prompts'],
  },
];

export function getGuidesForProject(projectId: string): GuideSummary[] {
  return GUIDES_CATALOG.filter((g) => g.relatedProjectIds.includes(projectId));
}
