export const NEW_GUIDES = [
  {
    slug: 'guides/inspect-github-repository-safely',
    title: 'How to Evaluate an Open-Source GitHub Repository Before Installing',
    description:
      'A step-by-step checklist for inspecting licenses, commit activity, dependencies, and releases on GitHub locally before running unfamiliar code.',
    category: 'Developer Tools',
    relatedProduct: { name: 'GitHubRepoAnalyzer', url: '/p/githubrepoanalyzer/' },
    lead:
      'Running an unfamiliar script or installing a browser extension from GitHub carries real risk if you only skim the headline. Before cloning or executing anything, spend three minutes verifying the project structure, license, and release integrity.',
    problem:
      'Developers and power users regularly discover useful open-source utilities on GitHub, but repository pages vary wildly in documentation quality. Long READMEs bury critical requirements, abandoned forks look active at a glance, and binary releases do not always match the source tree. Copying a repository URL into a third-party web analyzer also leaks private or internal repo metadata.',
    steps: [
      'Read the top of the repository and verify the owner account, primary language, and whether the repo is an original project or an unmaintained fork.',
      'Open the LICENSE file first. Confirm whether the project permits personal, educational, or commercial use (for example MIT, Apache-2.0, GPL, or source-available terms like BUSL-1.1).',
      'Check the commit history and recent Releases tab. Healthy projects show clear changelogs and automated build workflows (such as GitHub Actions) rather than unexplained binary uploads.',
      'Inspect package.json, requirements.txt, or manifest.json (for Chrome extensions) to see what permissions and external network hosts the software requests.',
      'For fast local triage without sending data to external APIs, use a client-side helper like GitHubRepoAnalyzer to summarize README headings, topics, and license details directly inside your browser.',
    ],
    limitations: [
      'A clean README and recent commits do not guarantee zero vulnerabilities — always review install scripts (postinstall hooks) and permissions before running code with elevated privileges.',
      'Local page analyzers read visible repository metadata and README text; they do not replace full static analysis or sandboxing for untrusted binaries.',
    ],
    privacyNote:
      'When auditing private or company repositories, avoid pasting URLs or source files into third-party cloud tools. Use local-only tools that make zero external network requests.',
    faq: [
      {
        q: 'What is the fastest red flag on a GitHub repository?',
        a: 'Obfuscated binary downloads with no build workflow, overly broad browser extension permissions (such as reading all sites when only one domain is needed), or mismatched repository ownership.',
      },
      {
        q: 'Why does the license matter if the code is public on GitHub?',
        a: 'Public visibility does not automatically grant permission to redistribute or use code commercially. Always read the LICENSE file.',
      },
    ],
  },
  {
    slug: 'guides/lock-windows-pc-with-bluetooth',
    title: 'How to Auto-Lock a Windows PC Using Bluetooth Proximity',
    description:
      'Compare Windows Dynamic Lock with lightweight Bluetooth proximity tray utilities, learn how to calibrate disconnect delays, and understand real-world limits.',
    category: 'Windows Security',
    relatedProduct: { name: 'BluetoothSafetyLock', url: '/p/bluetoothsafetylock/' },
    lead:
      'Leaving an unlocked Windows workstation unattended in an office, library, or shared home is one of the easiest ways to expose open sessions. Bluetooth proximity locking adds an automatic safety net when you walk away with your phone.',
    problem:
      'Pressing Win+L every time you stand up is a great habit, yet almost everyone forgets during a quick coffee break or phone call. Waiting five or ten minutes for the Windows idle screen timeout leaves mail, password managers, and terminals open far too long.',
    steps: [
      'Ensure your Windows 10 or Windows 11 account has a strong PIN or password enabled — proximity locking only works if Windows requires credentials on wake.',
      'Pair your smartphone or Bluetooth wearable via Windows Settings → Bluetooth & devices.',
      'Decide between built-in Windows Dynamic Lock (Settings → Accounts → Sign-in options → Dynamic lock) or a dedicated tray monitor like BluetoothSafetyLock that lets you choose a specific paired device and see connection status clearly.',
      'Test the disconnect range by walking out of the room with your phone and timing how many seconds pass before the Windows lock screen appears.',
      'Keep a short standard idle screen lock (for example 2–3 minutes) enabled as a fallback in case you leave your phone on your desk.',
    ],
    limitations: [
      'Bluetooth signal strength fluctuates through drywall, glass, and metal desks, so disconnect distance is approximate (often 5 to 15 meters).',
      'Aggressive smartphone battery optimization can pause Bluetooth advertising and trigger an early lock while you are still nearby.',
      'If you leave your phone on the desk when walking away, Bluetooth proximity will not lock the PC — manual Win+L remains the gold standard.',
    ],
    privacyNote:
      'Local Bluetooth proximity utilities check paired device status through Windows APIs offline and do not transmit location or device identifiers over the internet.',
    faq: [
      {
        q: 'Will Bluetooth auto-lock ever lock me out permanently?',
        answer:
          'No. It only triggers the standard Windows lock screen. You unlock your computer normally using your Windows Hello PIN, fingerprint, or password.',
      },
      {
        q: 'Can I use Bluetooth headphones instead of a phone?',
        a: 'Yes, any paired Bluetooth device that disconnects when you walk away can act as the proximity trigger.',
      },
    ],
  },
  {
    slug: 'guides/website-seo-security-audit-checklist',
    title: 'Technical Website Audit Checklist: SEO, Headers, and Core Web Vitals',
    description:
      'A practical pre-launch checklist covering canonical URLs, clean sitemaps, real HTTP 404 responses, security headers, and 360px mobile readability.',
    category: 'Web Quality',
    relatedProduct: { name: 'SiteScannerPro', url: '/p/sitescannerpro/' },
    lead:
      'Single-page apps and static sites frequently fail search indexing or advertising reviews because of small technical oversights: soft 404s, duplicate sitemap URLs, missing trust pages, or unreadable mobile contrast.',
    problem:
      'Many modern hosting templates include a catch-all rewrite that serves index.html for every unknown path. While convenient for client-side routing, it causes broken URLs to return HTTP 200 with homepage content — a classic soft-404 signal that wastes crawl budget and hurts content quality evaluations.',
    steps: [
      'Verify HTTP status codes: test a nonexistent URL (for example /this-page-does-not-exist/) and confirm the server returns HTTP 404 with a dedicated 404 page instead of the homepage.',
      'Audit sitemap.xml: ensure every listed URL returns HTTP 200, matches its own <link rel="canonical"> tag, and has no duplicate root/subpath versions of the same content.',
      'Check essential trust and policy pages: confirm About, Contact, Privacy Policy, and Terms of Use exist at real standalone URLs linked in the global footer.',
      'Inspect security headers: confirm Strict-Transport-Security (HSTS), X-Content-Type-Options: nosniff, Referrer-Policy, and a valid Content-Security-Policy (CSP) that allows required analytics or consent scripts.',
      'Test at 360px mobile width: check that body text is at least 15–16px, contrast is legible, tap targets are at least 44px high, and there is zero horizontal scrolling. Use SiteScannerPro to automate routine header and metadata checks.',
    ],
    limitations: [
      'Passing automated header and Lighthouse checks does not replace original, helpful writing. Search engines and review teams evaluate real editorial depth first.',
      'Overly strict CSP policies can silently block legitimate consent management scripts if third-party consent domains are omitted.',
    ],
    privacyNote:
      'Run automated website audits only against domains you own, manage, or have explicit permission to test.',
    faq: [
      {
        q: 'Why is a soft 404 worse than a real HTTP 404?',
        a: 'A real 404 tells crawlers a URL does not exist. A soft 404 returns HTTP 200 with duplicate homepage markup, which looks like thin or duplicated content across broken links.',
      },
      {
        q: 'Should ads.txt and robots.txt be listed in sitemap.xml?',
        a: 'No. Sitemaps should only contain canonical, indexable HTML pages meant for human readers.',
      },
    ],
  },
  {
    slug: 'guides/gapless-audio-playback-windows',
    title: 'How Gapless Audio Playback Works on Windows (and Why Tracks Click)',
    description:
      'Learn why MP3 files insert silence between continuous tracks, how FLAC and LAME headers fix it, and how to build seamless mixes on Windows.',
    category: 'Desktop Audio',
    relatedProduct: { name: 'Doggy-Player', url: '/p/doggyplayer/' },
    lead:
      'Listening to a live concert recording, concept album, or continuous DJ set only to hear a half-second stutter between tracks ruins the flow. Understanding audio frame padding explains why gaps happen and how to eliminate them.',
    problem:
      'Lossy formats like MP3 encode audio in fixed-size frames (typically 1,152 samples). When a song\'s exact length does not divide evenly into frames, the encoder pads the start and end with silence. Players that ignore encoder-delay metadata play that silence aloud as a noticeable click or pause.',
    steps: [
      'Check your source file format: lossless formats such as FLAC and WAV preserve exact sample boundaries natively without encoder-delay padding.',
      'If you use MP3, encode with a modern LAME encoder that writes Xing/Info gapless delay and padding headers into the file.',
      'Use a Windows desktop player that supports pre-buffering and gapless decoding (such as Doggy-Player) rather than basic browser players that tear down the audio pipeline between tracks.',
      'When preparing a single continuous compilation or DJ mix for devices that lack gapless support, join tracks cleanly with NOBreak-Audio-Builder so transitions remain sample-accurate.',
      'Avoid enabling aggressive audio normalizers or Bluetooth codec re-initialization between tracks, which can reintroduce brief pauses.',
    ],
    limitations: [
      'Older MP3 files encoded without LAME gapless tags cannot be made perfectly seamless by a player alone without crossfading or re-encoding from a lossless master.',
      'Some Bluetooth speakers introduce slight hardware buffer hiccups independently of the desktop audio player.',
    ],
    privacyNote:
      'Local desktop audio players and mixers process files directly on your drive with no cloud upload. Work only with audio files you own or are licensed to mix.',
    faq: [
      {
        q: 'Is crossfading the same as gapless playback?',
        a: 'No. Crossfading fades one track out while fading the next in, altering the original transition. True gapless playback plays the exact end sample of track 1 followed immediately by the first sample of track 2.',
      },
      {
        q: 'Which format is best for gapless albums?',
        a: 'FLAC is ideal for lossless archiving and native gapless support; Opus and modern LAME MP3 also support gapless metadata.',
      },
    ],
  },
  {
    slug: 'guides/group-walking-challenges-without-gps',
    title: 'How to Run a Group Step Challenge Without Sharing GPS Location',
    description:
      'How to organize a motivating team or friend walking challenge using phone step counters and privacy-first totals instead of live GPS tracking.',
    category: 'Privacy & Health',
    relatedProduct: { name: 'step.by.step', url: '/p/step.by.step/' },
    lead:
      'Office and friend-group step challenges are a simple way to stay active, but many participants drop out when an app demands continuous GPS access, corporate email signups, and public route maps showing where they live.',
    problem:
      'Counting steps does not require knowing where someone walked. Traditional social fitness apps bundle step leaderboards with GPS route tracking, exposing daily routines, home addresses, and travel schedules unnecessarily.',
    steps: [
      'Agree on a clear, inclusive goal format: daily averages, weekly group milestones, or weekend team targets work better than all-or-nothing individual rankings.',
      'Choose a coordinate-free tool such as step.by.step that reads only step counts from Android Health Connect or Apple HealthKit — never GPS coordinates.',
      'For in-person group walks, use offline Bluetooth Low Energy proximity sync so names and totals stay strictly between nearby phones without touching a server.',
      'For remote teams, use nickname-only group accounts (no email collection) and celebrate shared milestones together.',
      'Keep participation completely voluntary and allow participants to test the app in offline sample mode first.',
    ],
    limitations: [
      'Without GPS, distance is estimated from step count and stride length rather than satellite path measurement, so mileage is approximate.',
      'Automatic background step syncing requires granting Health Connect (Android) or HealthKit (iOS) step-read permission in the installed app.',
    ],
    privacyNote:
      'Data minimization builds trust in workplace and community wellness activities. Never require employees or friends to share live location maps to join a walking challenge.',
    faq: [
      {
        q: 'How accurate is step-based distance without GPS?',
        a: 'For everyday walking challenges, step-based distance is consistent enough to compare weekly progress while keeping exact routes completely private.',
      },
      {
        q: 'Do participants need to share their email address?',
        a: 'Not with nickname-based tools like step.by.step, which avoid email collection altogether.',
      },
    ],
  },
  {
    slug: 'guides/write-better-ai-image-prompts',
    title: 'How to Structure Repeatable AI Image Prompts Without Brand Clichés',
    description:
      'A practical five-part prompt structure for Midjourney, Gemini, ChatGPT, and DALL-E that produces consistent results without relying on trademarked brands or celebrities.',
    category: 'AI & Creative',
    relatedProduct: { name: 'SecretPrompts', url: '/p/secretprompts/' },
    lead:
      'Relying on celebrity names or copyrighted studio franchises in AI image prompts creates inconsistent outputs, triggers safety refusals, and limits how you can use the resulting artwork. Learning visual vocabulary gives you far better control.',
    problem:
      'Beginners often paste a brand name or movie title hoping the model will copy a mood or lighting setup. In practice, describing the actual lighting, lens focal length, color palette, and surface materials yields sharper, more repeatable images that are genuinely original.',
    steps: [
      'Start with a concrete subject and action: specify age/object, posture, wardrobe or materials, and setting in one clear sentence.',
      'Define lighting explicitly: use photography terms such as "soft north-facing window light," "golden-hour rim light," or "overcast diffused daylight" instead of vague words like "epic."',
      'Specify camera perspective and composition: name the framing (close-up portrait, isometric diorama, wide architectural shot), lens feel (35mm documentary, 85mm shallow depth of field), and foreground/background separation.',
      'Describe material and color restraint: pick two or three dominant tones (for example warm cedar, slate grey, muted brass) rather than listing ten competing styles.',
      'Adapt model parameters cleanly: use --ar 4:5 or --ar 16:9 in Midjourney, or state "vertical 4:5 editorial composition" in natural language for Gemini and ChatGPT. Browse tested examples with full settings breakdowns on SecretPrompts.',
    ],
    limitations: [
      'Different AI image models weigh prompt order differently; Midjourney responds strongly to concise clauses and parameters, while Gemini and ChatGPT follow natural-language scene descriptions best.',
      'Even with identical text, random seeds produce variation — iterate by changing one variable (lighting or framing) at a time.',
    ],
    privacyNote:
      'Avoid using real people\'s likenesses without consent or trademarked characters in commercial or public projects. Always follow the acceptable-use policy of your chosen AI generator.',
    faq: [
      {
        q: 'How long should an AI image prompt be?',
        a: 'Usually 35 to 80 well-chosen words. Overloading a prompt with contradictory buzzwords dilutes subject clarity.',
      },
      {
        q: 'Where can I see tested prompt structures with settings?',
        a: 'Visit SecretPrompts at nrnworld.one/SecretPrompts/, where every prompt has its own detail page explaining purpose, model, settings, and variations.',
      },
    ],
  },
];
