import type { ProductEditorialContent } from '../productEditorialTypes';

export const EXTENSIONS_EDITORIAL: Record<string, ProductEditorialContent> = {
  'flash-video-downloader': {
    problemSolved:
      'Many web publishers, educators, and internal portals embed standard HTML5 MP4, WEBM, or unencrypted HLS (M3U8) videos without providing a direct Save button. When you need to archive a lecture you recorded, a Creative Commons clip, or a video from your own website for offline viewing or review, digging through browser DevTools network tabs is slow and error-prone. FlashVideoDownloader inspects open media streams loaded by the active tab and lets you save permitted files with a clean interface.',
    howToUseSteps: [
      'Install FlashVideoDownloader from the official Chrome Web Store or Firefox Add-ons listing.',
      'Open the webpage containing an open, unencrypted video that you own or have explicit permission to download.',
      'Start playback briefly so the browser requests the media stream or file URL.',
      'Click the FlashVideoDownloader toolbar icon to inspect detected MP4, WEBM, or non-DRM M3U8 streams, including available resolution or file size when reported by the server.',
      'Select the file you have rights to archive and save it to your local Downloads folder. Pause or cancel active transfers at any time from the popup.',
    ],
    realFeatures: [
      'Detects standard HTML5 MP4, WEBM, and unencrypted HLS (M3U8) streams on the active tab.',
      'In-popup preview metadata and download controls (start, pause, cancel) with a local history list.',
      'Runs locally in your browser with no external conversion servers and no cloud account required.',
      'Respects DRM boundaries — encrypted streams are deliberately not decrypted or bypassed.',
    ],
    limitations: [
      'Does not download DRM-protected streams (Widevine, PlayReady, FairPlay) or paywalled streaming services.',
      'Cannot download from platforms whose terms prohibit downloading or restrict media access in Chrome Web Store policies (such as YouTube).',
      'Very large fragmented M3U8 streams depend on available browser memory during local assembly.',
    ],
    privacyAndLawfulUse:
      'Lawful use only: FlashVideoDownloader is built exclusively for saving videos you own, created, or have explicit permission to download offline (such as open-licensed educational media, personal recordings, or your own hosted content). Never use this extension to download copyrighted material without authorization or in violation of a website\'s terms of service. All detection and history stay locally in your browser.',
    faq: [
      {
        question: 'Why does FlashVideoDownloader not detect a video on some streaming sites?',
        answer:
          'Commercial streaming platforms typically use DRM encryption (such as Widevine) or restricted delivery methods. FlashVideoDownloader only handles open, unencrypted streams and never attempts to bypass DRM.',
      },
      {
        question: 'Does the extension upload my browsing history or video URLs?',
        answer:
          'No. Stream detection and download history remain strictly inside your browser profile. Nothing is sent to nRnWorld servers.',
      },
      {
        question: 'Is it legal to save videos from the web?',
        answer:
          'Only when you own the content, hold a license (such as Creative Commons), or have explicit permission from the rights holder and the host website.',
      },
    ],
  },
  'auto-account-maker': {
    problemSolved:
      'Developers, QA engineers, and privacy-conscious users frequently need to test registration forms, verify onboarding emails, or evaluate web tools without exposing their primary personal email address to marketing lists. Manually generating a disposable inbox, filling repetitive form fields, switching tabs for a verification code, and saving test credentials takes time and clutters password managers. AutoAccountMaker streamlines this workflow locally in the browser for legitimate testing and permitted signups.',
    howToUseSteps: [
      'Install AutoAccountMaker from the Chrome Web Store or Firefox Add-ons.',
      'Open a staging environment, local development app, or website whose terms permit disposable email addresses.',
      'Open the AutoAccountMaker side panel or popup to create a temporary inbox via mail.tm.',
      'Use the form helper to fill standard registration fields (email, username, and a strong random password) and monitor the temporary inbox for the confirmation email.',
      'Store the generated test credentials in the encrypted local vault and export them as .enc, CSV, or PDF if your QA workflow needs records.',
    ],
    realFeatures: [
      'Integrates with mail.tm for temporary email addresses and incoming verification messages.',
      'Detects common signup form inputs and generates strong unique passwords locally.',
      'Built-in local credential vault with encrypted backup export (.enc), plus CSV and PDF export options.',
      'Available in seven interface languages (English, Swedish, Turkish, Arabic, Spanish, German, and French).',
    ],
    limitations: [
      'Many websites block disposable email domains by policy; AutoAccountMaker does not bypass domain blocks or CAPTCHAs.',
      'Temporary inboxes expire over time and should never be used for banking, healthcare, government, or long-term recovery accounts.',
      'Complex multi-step custom JavaScript forms may require manual field entry.',
    ],
    privacyAndLawfulUse:
      'Lawful use only: AutoAccountMaker is intended for software QA testing, developer staging workflows, and personal inbox hygiene on services that allow temporary email addresses. Never use it to create multiple accounts to abuse free trials, evade bans, spam services, or violate any website\'s Terms of Service. Credentials stay locally in your browser unless you export them.',
    faq: [
      {
        question: 'Should I use a temporary email for important personal accounts?',
        answer:
          'No. Temporary inboxes expire and cannot be relied on for password resets. Use your real email or a permanent email alias for any account you plan to keep.',
      },
      {
        question: 'Where are the generated credentials stored?',
        answer:
          'They are stored locally inside your browser extension storage. nRnWorld does not receive or store your generated accounts or passwords.',
      },
      {
        question: 'Does AutoAccountMaker bypass CAPTCHAs or anti-bot checks?',
        answer:
          'No. It never solves or bypasses CAPTCHAs or anti-abuse systems, and it should only be used where automated form filling is permitted.',
      },
    ],
  },
  'private-link-saver': {
    problemSolved:
      'Default browser bookmark bars are visible to anyone looking over your shoulder, during screen-sharing calls, or on a shared household or work computer. Moving sensitive links into hidden nested folders still leaves them exposed in Chrome\'s bookmark manager and address bar autocomplete. PrivateLinkSaver solves this by keeping a dedicated, password-locked bookmark vault inside your browser, completely separate from Chrome\'s public bookmark bar.',
    howToUseSteps: [
      'Install PrivateLinkSaver from the Chrome Web Store or Firefox Add-ons.',
      'Open the extension for the first time and set a master password to lock your local vault.',
      'When you want to save a link privately, click the PrivateLinkSaver icon, unlock the vault, and store the current tab or paste a custom URL with tags or folders.',
      'Lock the vault manually or rely on the inactivity auto-lock before sharing your screen or stepping away.',
      'Export an encrypted backup whenever you migrate devices so you never lose your saved links.',
    ],
    realFeatures: [
      'Password-protected local vault separate from Chrome\'s native bookmarks and Omnibox suggestions.',
      'Folder and tag organization with instant local search once unlocked.',
      'Runs 100% offline in your browser without cloud sync accounts or external databases.',
      'Quick lock controls designed for presenters, developers, and shared workstations.',
    ],
    limitations: [
      'Because there is no cloud account or password-recovery server, forgetting your master password means locked data cannot be recovered by nRnWorld.',
      'Protecting a link in PrivateLinkSaver does not automatically erase entries from your browser\'s standard browsing history.',
      'Bookmarks do not sync automatically across devices unless you manually export and import a backup.',
    ],
    privacyAndLawfulUse:
      'All saved links and vault settings stay strictly on your local device. nRnWorld has zero access to your master password or stored URLs. Use PrivateLinkSaver responsibly in accordance with your workplace IT policies and applicable local laws.',
    faq: [
      {
        question: 'Will links saved in PrivateLinkSaver appear in Chrome\'s bookmark bar?',
        answer:
          'No. PrivateLinkSaver stores links in its own isolated extension storage, separate from Chrome\'s built-in bookmark bar and bookmark manager.',
      },
      {
        question: 'What happens if I forget my vault password?',
        answer:
          'Because everything is stored locally with no nRnWorld account server, we cannot reset your password. Keep a safe backup of your password.',
      },
    ],
  },
  'note-pin': {
    problemSolved:
      'When researching documentation, reviewing pull requests, or comparing products across dozens of open tabs, notes taken in a separate app quickly lose context. You end up forgetting which page a reminder belonged to. NotePin lets you attach lightweight sticky notes directly to a webpage so your reminder reappears automatically the next time you visit that exact URL.',
    howToUseSteps: [
      'Install NotePin from the Chrome Web Store or Firefox Add-ons.',
      'Navigate to any webpage where you want to leave a reminder, checklist, or annotation.',
      'Click the NotePin toolbar icon to create a new sticky note and optionally anchor it to a specific section of the page.',
      'Type your note and pick a color or collapsed state; NotePin saves automatically as you type.',
      'Return to the page later and your note loads immediately from local browser storage, even without an internet connection.',
    ],
    realFeatures: [
      'Pins persistent sticky notes to specific URLs and webpage elements.',
      '100% offline storage using browser extension storage — no sign-in, no cloud sync fees.',
      'Minimal footprint that stays out of the way until you revisit a page with notes.',
      'Works across documentation portals, dashboards, shopping lists, and study pages.',
    ],
    limitations: [
      'Websites that dynamically change their URL query strings or rewrite DOM structures frequently may cause element-anchored notes to fall back to page-level placement.',
      'Notes are stored per browser profile and do not sync across different computers automatically.',
      'Browser-internal pages (such as chrome://settings) restrict extensions from injecting notes.',
    ],
    privacyAndLawfulUse:
      'NotePin stores every note locally on your device. No page text, URLs, or notes are transmitted to external servers. Do not store sensitive passwords or payment card numbers in plain sticky notes on shared computers.',
    faq: [
      {
        question: 'Can other visitors see the sticky notes I pin to a website?',
        answer:
          'No. Notes are completely private and stored only inside your local browser profile.',
      },
      {
        question: 'Does NotePin require an account or subscription?',
        answer:
          'No. It works offline immediately after installation with no account required.',
      },
    ],
  },
  'github-repo-analyzer': {
    problemSolved:
      'Evaluating an unfamiliar GitHub repository before running its code or adding it as a dependency takes time: READMEs can be long, marketing-heavy, or written in another language, while key facts like license, maintenance activity, and primary languages are scattered across the page. GitHubRepoAnalyzer extracts and summarizes a repository\'s structure deterministically on your own device in seconds.',
    howToUseSteps: [
      'Install GitHubRepoAnalyzer in Chrome or a Chromium-based browser that supports Manifest V3.',
      'Open any public or private repository page on github.com.',
      'Click the GitHubRepoAnalyzer icon to view the structured digest: short purpose summary, README key points, topics, license, and language breakdown.',
      'Switch the interface language (English, Swedish, Turkish, Arabic, or Spanish) to translate descriptive text on-device while preserving code identifiers.',
      'Optionally use the "Ask your AI" copy helper to grab a clean summary context for your preferred chat tool.',
    ],
    realFeatures: [
      'Deterministic on-device extraction of README headings, description, license, topics, and languages.',
      'Zero external APIs, zero remote AI calls, and zero telemetry — works on private repositories without leaking code.',
      'Uses Chrome\'s built-in local Translator and LanguageDetector APIs when translating summaries.',
      'Supports five UI languages including full right-to-left Arabic layout.',
    ],
    limitations: [
      'Built-in on-device translation relies on Chrome\'s local Translator API availability in your browser version.',
      'Only analyzes what is visible on the GitHub repository page; it does not execute static security scans across every file in the git tree.',
      'Very sparse repositories without a README or description will produce a correspondingly brief summary.',
    ],
    privacyAndLawfulUse:
      'GitHubRepoAnalyzer makes zero network requests to third-party servers. All parsing and translation run locally inside your browser, making it safe to use while reviewing internal or private repositories in compliance with your organization\'s policies.',
    faq: [
      {
        question: 'Does GitHubRepoAnalyzer send my private repository README to an AI server?',
        answer:
          'No. It makes no external network calls at all. Every summary is computed locally in the browser.',
      },
      {
        question: 'How is this different from an AI code reviewer?',
        answer:
          'It is a fast, deterministic triage digest for understanding what a repository is and checking license/metadata before you clone or install it.',
      },
    ],
  },
};
