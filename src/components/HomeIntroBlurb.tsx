import React from 'react';

/**
 * Subtle ~200-word editorial introduction that matches the existing dark card
 * language (same width, border, and surface as the search bar above it).
 */
export const HomeIntroBlurb: React.FC = () => {
  return (
    <section
      aria-labelledby="nrnworld-intro-heading"
      className="max-w-5xl mx-auto mt-10 px-1"
    >
      <div className="bg-[#121212]/90 border border-white/5 rounded-2xl p-5 sm:p-7 text-sm sm:text-[15px] leading-relaxed text-white/75 space-y-3">
        <h2
          id="nrnworld-intro-heading"
          className="font-sora text-base sm:text-lg font-bold text-white"
        >
          About nRnWorld — Software, Browser Extensions &amp; Practical Guides
        </h2>
        <p>
          nRnWorld is an independent software hub publishing free browser extensions,
          Windows desktop utilities, web applications, browser games, and original
          step-by-step guides. Every project listed above is built to solve a specific
          everyday problem — from password-protecting private bookmarks and pinning
          offline sticky notes to checking Stockholm street-parking zones, looking up
          European emergency numbers, or inspecting GitHub repositories locally without
          cloud tracking.
        </p>
        <p>
          The tools are designed for everyday users, developers, travelers, and local
          residents who prefer lightweight, local-first software with transparent release
          notes on GitHub and official browser web stores. Alongside the software
          catalog, nRnWorld maintains 12 practical tutorials covering browser privacy,
          Windows security, gapless audio playback, web audits, and AI prompting.
          Explore all tutorials in the{' '}
          <a href="/guides/" className="text-blue-400 hover:text-blue-300 underline">
            Guides section
          </a>
          , read more on{' '}
          <a href="/about/" className="text-blue-400 hover:text-blue-300 underline">
            About
          </a>
          , or reach out via{' '}
          <a href="/contact/" className="text-blue-400 hover:text-blue-300 underline">
            Contact
          </a>
          .
        </p>
      </div>
    </section>
  );
};
