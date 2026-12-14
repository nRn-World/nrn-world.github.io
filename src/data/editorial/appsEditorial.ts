import type { ProductEditorialContent } from '../productEditorialTypes';

export const APPS_EDITORIAL: Record<string, ProductEditorialContent> = {
  parkisthlm: {
    problemSolved:
      'Street parking in Stockholm is divided into five municipal tariff zones (Taxa 1 through Taxa 5), each with different hourly prices, paid-time windows, and free evening or weekend rules. Drivers often struggle to tell which zone starts at the next street corner before arriving. ParkiSthlm visualizes Stockholm\'s official parking zones on a fast, mobile-friendly map so you can check likely tariffs in advance.',
    howToUseSteps: [
      'Open ParkiSthlm in your mobile or desktop browser, or install it from Google Play.',
      'Pan or search to the Stockholm neighborhood or street where you plan to park.',
      'Tap a street or zone layer to inspect the tariff level (Taxa 1–5), standard hourly rate, and paid hours.',
      'Always double-check the physical street signs (vägmärken) and servicing-day rules (städdag) when you park your vehicle.',
    ],
    realFeatures: [
      'Interactive OpenStreetMap view highlighting Stockholm municipal parking zones (Taxa 1–5).',
      'Clear hourly rate and time-window reference aligned with Trafikkontoret\'s published tariff structure.',
      'Progressive Web App caching so recently viewed areas stay accessible on weak mobile connections.',
      'No account creation, no vehicle plate tracking, and no payment middleman fees.',
    ],
    limitations: [
      'Municipal parking rules, temporary roadwork, and street-cleaning days (städdagar) can change on short notice — physical street signs always take legal precedence.',
      'Covers municipal street parking in Stockholm; private parking garages and commercial lots set their own separate rates.',
      'Does not process parking payments; use Stockholm\'s official Betala P app or authorized parking apps to start a ticket.',
    ],
    privacyAndLawfulUse:
      'ParkiSthlm does not require an account and does not store your location history on nRnWorld servers. Map lookups are used purely for informational planning; drivers remain responsible for following local road signage and Swedish traffic regulations.',
    faq: [
      {
        question: 'Can I pay for parking inside ParkiSthlm?',
        answer:
          'No. ParkiSthlm is an informational zone and tariff map. Pay using Stockholm\'s official Betala P app or an authorized parking operator.',
      },
      {
        question: 'Are the zone prices guaranteed to match every street sign?',
        answer:
          'Tariffs are based on published municipal zones, but temporary signage, loading zones, and street-cleaning restrictions always override map data.',
      },
    ],
  },
  'global-emergency': {
    problemSolved:
      'When traveling abroad, stress makes it hard to remember whether a country uses 112, 999, 911, or separate numbers for police, ambulance, and fire services. Searching through slow pages during an urgent moment wastes critical seconds. Global Emergency is a lightweight, source-backed Progressive Web App that provides country emergency numbers and travel safety references offline.',
    howToUseSteps: [
      'Open Global Emergency in your browser before your trip and optionally add it to your phone\'s home screen.',
      'Select your destination country from the list or search bar.',
      'Review the local police, ambulance, and fire numbers along with notes on EU 112 coverage.',
      'Keep the app cached on your phone so you can open the reference list even without mobile roaming data.',
    ],
    realFeatures: [
      'Source-backed emergency numbers for countries across Europe and worldwide.',
      'Offline-ready PWA design that loads quickly on low-bandwidth mobile connections.',
      'Clean, high-contrast typography built for rapid reading under stress.',
      'Zero login barriers and zero personal tracking.',
    ],
    limitations: [
      'Global Emergency is an informational reference directory and cannot place emergency calls directly or dispatch responders.',
      'Telecom routing and regional non-emergency numbers can change; verify local numbers with official government travel advisories when planning a trip.',
      'In immediate danger within the EU, dial 112 directly from your phone dialer.',
    ],
    privacyAndLawfulUse:
      'Global Emergency stores reference data locally for offline availability and does not collect personal health or location data. Always follow official instructions from local emergency services.',
    faq: [
      {
        question: 'Does 112 work across all of Europe?',
        answer:
          '112 works in all EU member states and many neighboring European countries, though several countries also maintain dedicated local numbers for police, ambulance, and fire.',
      },
      {
        question: 'Does Global Emergency work without an internet connection?',
        answer:
          'Yes, once loaded in your browser or installed as a PWA, cached country numbers remain readable offline.',
      },
    ],
  },
  'secret-prompts': {
    problemSolved:
      'Many AI image prompt directories dump raw one-line prompts with no explanation of why they work, which model they were tested on, or how to adapt lighting and aspect ratios. Worse, many rely on copyrighted characters or celebrity names that trigger filters or create legal risk. SecretPrompts provides an original, brand-safe gallery where each prompt includes a dedicated explanation page with settings, variations, and expected output notes.',
    howToUseSteps: [
      'Open SecretPrompts at nrnworld.one/SecretPrompts/ and browse by category or AI model.',
      'Click any prompt card to open its dedicated detail page with purpose, recommended model, parameters, and variation ideas.',
      'Copy the prompt text and swap bracketed placeholders (such as subject, lighting, or color palette) to match your own creative brief.',
      'Run the prompt in Midjourney, Gemini, ChatGPT, or DALL-E and adjust the aspect ratio or style weight as described in the guide.',
    ],
    realFeatures: [
      'Dedicated indexable detail page for every prompt with 250+ words of structured guidance.',
      'Single deduplicated gallery view with category and model filters — no repeated cards.',
      'Original, brand-free and celebrity-free prompt formulations suitable for lawful creative workflows.',
      'Direct links to Privacy Policy, Terms of Use, Contact, and DMCA reporting.',
    ],
    limitations: [
      'AI image generators are non-deterministic; identical prompt text will produce visual variations across model versions and seeds.',
      'Some model-specific flags (such as --ar or --stylize) apply primarily to Midjourney and should be translated into natural language for Gemini or ChatGPT.',
      'SecretPrompts is a prompt reference library, not a hosted GPU image generator.',
    ],
    privacyAndLawfulUse:
      'Prompts published on SecretPrompts avoid celebrity likenesses and trademarked characters. Users remain responsible for following the terms and content policies of whichever AI image generator they choose.',
    faq: [
      {
        question: 'Can I use these prompts in Midjourney, Gemini, and DALL-E?',
        answer:
          'Yes. Each detail page notes the primary tested model and explains how to adapt parameters for other image generators.',
      },
      {
        question: 'How do I report a prompt or submit a DMCA notice?',
        answer:
          'Use the Report / DMCA link in the SecretPrompts footer or email bynrnworld@gmail.com with the exact URL.',
      },
    ],
  },
  'site-scanner-pro': {
    problemSolved:
      'Before launching a website or submitting it for search indexing and ad review, small technical mistakes — missing canonical tags, broken sitemap URLs, weak contrast, or missing security headers — often go unnoticed. SiteScannerPro checks a URL across SEO metadata, performance hints, security headers, and accessibility basics in one structured report.',
    howToUseSteps: [
      'Open SiteScannerPro in your browser.',
      'Enter the public URL of a website you own or have permission to audit.',
      'Run the scan and review the category scores across SEO, Security, Accessibility, and Performance.',
      'Fix flagged items such as missing meta descriptions, HTTP status issues, or missing CSP/HSTS headers, then re-scan to confirm.',
    ],
    realFeatures: [
      'Checks essential SEO tags (title, meta description, canonical, Open Graph, headings).',
      'Inspects HTTP security headers including Content-Security-Policy, HSTS, and X-Content-Type-Options.',
      'Highlights common accessibility and mobile readability issues.',
      'Browser-based interface requiring no local CLI installation.',
    ],
    limitations: [
      'Automated scanners cannot replace manual editorial review, real-device mobile testing, or full penetration testing.',
      'Sites behind strict bot firewalls or authentication walls may block automated HTML fetches.',
      'Intended only for auditing websites you own or have authorization to inspect.',
    ],
    privacyAndLawfulUse:
      'Only scan domains you own, manage, or have explicit permission to evaluate. SiteScannerPro performs standard read-only HTTP metadata checks and never runs intrusive exploits.',
    faq: [
      {
        question: 'Does a high automated score guarantee Google AdSense approval?',
        answer:
          'No. Technical health is necessary, but AdSense also requires original, substantial editorial content, clear navigation, and policy compliance.',
      },
      {
        question: 'Can I scan sites that require a login?',
        answer:
          'No. SiteScannerPro only inspects publicly accessible pages.',
      },
    ],
  },
  'bluetooth-safety-lock': {
    problemSolved:
      'Stepping away from a Windows workstation for even a minute in an office, library, or shared home leaves your open desktop exposed. Manually pressing Win+L every time is easy to forget. BluetoothSafetyLock monitors a paired Bluetooth device (such as your phone or headphones) and locks Windows automatically when the signal drops out of range.',
    howToUseSteps: [
      'Download the latest verified release archive from the GitHub Releases link on this page.',
      'Extract the ZIP folder and run BluetoothSafetyLock on Windows 10 or Windows 11.',
      'Select your already-paired Bluetooth phone or wearable from the tray utility list.',
      'Configure your preferred disconnect grace period so brief signal hiccups do not trigger accidental locks, then test by walking away.',
    ],
    realFeatures: [
      'Lightweight Windows system tray utility with minimal CPU and memory overhead.',
      'Triggers the native Windows LockWorkStation API when your selected Bluetooth device disconnects.',
      'Runs completely offline with no background telemetry or cloud login.',
      'Open-source repository on GitHub so you can inspect the exact locking behavior.',
    ],
    limitations: [
      'Bluetooth signal range varies significantly across walls, desks, and adapter hardware (typically 5–15 meters).',
      'Phone power-saving modes may put Bluetooth advertising to sleep and cause an early lock.',
      'Should complement — not replace — a strong Windows PIN/password and standard idle screen-lock timeout.',
    ],
    privacyAndLawfulUse:
      'BluetoothSafetyLock runs strictly locally on your Windows PC and never transmits device addresses or lock events over the network. Always keep a standard Windows sign-in password enabled.',
    faq: [
      {
        question: 'Does Windows SmartScreen show a warning on first launch?',
        answer:
          'Unsigned independent Windows utilities can trigger a SmartScreen notice. You can verify the release hash on GitHub Releases or inspect and build from source.',
      },
      {
        question: 'Does it work if my phone battery dies?',
        answer:
          'Yes — when the phone shuts off, the Bluetooth connection drops and Windows locks after the grace delay. You unlock Windows normally with your PIN or password.',
      },
    ],
  },
  'doggy-player': {
    problemSolved:
      'Many modern media players either push streaming subscriptions and telemetry or insert audible micro-gaps between tracks on live albums and continuous DJ mixes. Doggy-Player is a focused Windows desktop media player built for local audio and video libraries with gapless playback, custom equalizer presets, and skinnable controls.',
    howToUseSteps: [
      'Download the latest Windows release package from GitHub Releases.',
      'Extract the archive and launch Doggy-Player.',
      'Drag and drop local audio or video folders (MP3, FLAC, WAV, OGG, MP4) into the playlist.',
      'Open the built-in equalizer or theme selector to tune sound and appearance to your setup.',
    ],
    realFeatures: [
      'Gapless audio playback engine designed for continuous albums and seamless mixes.',
      'Multi-band equalizer with customizable presets and responsive desktop UI.',
      'Handles local audio and video files without requiring a streaming account.',
      'Open source under nRnWorld on GitHub.',
    ],
    limitations: [
      'Designed for Windows 10 and Windows 11 desktops; macOS and Linux builds are not packaged.',
      'Plays local media files only — does not connect to DRM-protected commercial music streaming services.',
      'Gapless precision on legacy MP3 files depends on valid LAME/Xing encoder delay headers.',
    ],
    privacyAndLawfulUse:
      'Doggy-Player operates offline on your local media library with no analytics or cloud scanning of your folders. Play only media files you own or are licensed to use.',
    faq: [
      {
        question: 'Why do some MP3 albums still have a tiny gap?',
        answer:
          'Older MP3 encoders omit gapless padding metadata. Re-ripping to FLAC or encoding with modern LAME headers enables true sample-accurate gapless playback.',
      },
      {
        question: 'Does Doggy-Player require an internet connection?',
        answer:
          'No. It is a fully offline desktop media player.',
      },
    ],
  },
  'step-by-step': {
    problemSolved:
      'Group walking challenges are motivating for coworkers, friends, and families, but most fitness apps force everyone to create email accounts, share continuous GPS routes, and expose home or work locations on public maps. step.by.step tracks group steps, estimated distance, and shared goals without ever collecting GPS coordinates or email addresses.',
    howToUseSteps: [
      'Open step.by.step in your browser or install the Android/iOS build.',
      'Choose "Close by" for an offline Bluetooth Low Energy walk with nearby friends, or "Together live" for a remote group challenge.',
      'Create a group with nickname-only accounts (no email required) and set a daily, weekly, or monthly group step goal.',
      'Sync step totals from your phone\'s health store (Health Connect or HealthKit) and track shared progress on the group leaderboard.',
    ],
    realFeatures: [
      'Two privacy-first modes: offline nearby Bluetooth Low Energy sync and coordinate-free live group totals.',
      'Server API explicitly rejects any payload containing GPS coordinates.',
      'Nickname accounts with salted scrypt password hashing and a built-in local test mode.',
      'Available in Swedish, Danish, and English with locally bundled fonts and icons.',
    ],
    limitations: [
      'Automatic background step reading requires the installed Android (Health Connect) or iOS (HealthKit) app; the web version relies on manual or test-mode entry.',
      'Because GPS is deliberately excluded, step.by.step does not draw route maps or measure exact elevation gain.',
      'Bluetooth Low Energy nearby sync works only within short physical proximity.',
    ],
    privacyAndLawfulUse:
      'step.by.step is built around data minimization: no GPS tracking, no email harvesting, and no external font trackers. Participation in workplace or group challenges should always be voluntary.',
    faq: [
      {
        question: 'Does step.by.step ever track my GPS route?',
        answer:
          'No. The app never requests GPS coordinates, and the live group server rejects requests containing location coordinates.',
      },
      {
        question: 'Can we try it before creating a group?',
        answer:
          'Yes. The built-in test mode uses sample data locally and makes zero network requests.',
      },
    ],
  },
  ribegatan: {
    problemSolved:
      'Residential housing associations (samfällighetsföreningar) often bury essential resident information — laundry bookings, parking rules, EV charging guidelines, snow clearing schedules, and annual meeting minutes — inside scattered PDFs or outdated portals. Ribegatan.se is a live reference website built by nRnWorld for Ribe Samfällighetsförening in Kista, Stockholm, organizing everything into one fast, mobile-ready hub.',
    howToUseSteps: [
      'Open the live reference site at ribegatan.se on any desktop, tablet, or smartphone.',
      'Use the top navigation or site-wide search to find practical resident guides (parking, EV charging, waste, broadband, and maintenance).',
      'Browse the document archive for board minutes, statutes, and resident forms.',
      'Contact nRnWorld via nrnworld.one/contact/ if your association or organization wants a similar lightweight community website.',
    ],
    realFeatures: [
      'Clear resident start page with live clock, Swedish name day, week number, and seasonal dates.',
      'Structured document archive for statutes, meeting minutes, and downloadable forms.',
      'Practical homeowner guides covering parking, EV charging, waste sorting, heating, and winter maintenance.',
      'Fast, accessible responsive layout tailored to the neighborhood\'s visual identity.',
    ],
    limitations: [
      'Ribegatan.se is a bespoke reference website built specifically for Ribe Samfällighetsförening; its source repository is private.',
      'Content is published in Swedish for local residents of the Kista community.',
      'nRnWorld maintains the technical reference, while association policies and board decisions belong to the community board.',
    ],
    privacyAndLawfulUse:
      'The Ribegatan reference site serves public community information without requiring resident logins or intrusive third-party ad trackers.',
    faq: [
      {
        question: 'Why is Ribegatan listed in the nRnWorld catalog?',
        answer:
          'It serves as a real-world web engineering reference demonstrating how nRnWorld designs fast, structured informational websites for local organizations.',
      },
      {
        question: 'Can other housing associations request a similar website?',
        answer:
          'Yes. Use the Contact page on nrnworld.one to discuss requirements and scope.',
      },
    ],
  },
};
