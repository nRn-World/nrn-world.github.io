import React from 'react';
import { Bookmark, Menu, X, Github, User } from 'lucide-react';
import { Project } from '../types';
import { GITHUB_PROFILE_URL } from '../constants/social';
import { useI18n } from '../i18n/context';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  savedProjects: string[];
  allProjects: Project[];
  onOpenSavedDrawer: () => void;
  onOpenDocs: () => void;
  onOpenConnect: () => void;
  onOpenAbout: () => void;
  onResetView: () => void;
  activeView: 'hub' | 'details';
}

export const Navbar: React.FC<NavbarProps> = ({
  savedProjects,
  allProjects,
  onOpenSavedDrawer,
  onOpenDocs,
  onOpenConnect,
  onOpenAbout,
  onResetView,
  activeView,
}) => {
  const { t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>, closeMobile = false) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onOpenAbout();
      if (closeMobile) setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      aria-label="Huvudmeny"
      className="fixed top-0 left-0 right-0 w-full max-w-full z-50 bg-[#0D0D0D]/95 md:backdrop-blur-2xl border-b border-white/5 safe-area-top"
    >
      <div className="flex justify-between items-center gap-1.5 sm:gap-4 h-14 sm:h-16 px-3 sm:px-4 md:px-8 max-w-[940px] mx-auto min-w-0">
        {/* Brand — always show full nRnWorld */}
        <button
          onClick={onResetView}
          className="flex items-center gap-1.5 sm:gap-2.5 text-left group cursor-pointer min-w-0 flex-1 overflow-hidden lg:-ml-16 xl:-ml-40"
        >
          <img
            src="/logo-v4.webp"
            alt=""
            aria-hidden
            width={48}
            height={48}
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform shrink-0"
            fetchPriority="high"
            decoding="async"
          />
          <span className="text-[15px] sm:text-xl md:text-2xl font-black tracking-tight text-white leading-none truncate">
            n<span className="text-blue-500">R</span>n{t('navbar.brandWorld')}
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Snabblänkar"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50 ml-4"
        >
          <button
            onClick={onResetView}
            className={`py-1.5 transition-colors cursor-pointer ${
              activeView === 'hub'
                ? 'text-white border-b-2 border-blue-500 font-semibold'
                : 'hover:text-white'
            }`}
          >
            {t('navbar.allProjects')}
          </button>
          <a
            href="/guides/"
            className="py-1.5 transition-colors hover:text-white"
          >
            Guides
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 lg:mr-10 xl:mr-24">
          {/* Active Projects Counter Badge */}
          <div className="hidden lg:flex items-center px-3.5 py-1.5 bg-white/5 rounded-full border border-white/10 text-xs text-white/70 font-mono">
            <span className="text-blue-400 font-bold mr-1.5">{allProjects.length}</span> {t('navbar.projects')}
          </div>

          {/* About Page */}
          <a
            href="/about/"
            onClick={(e) => handleAboutClick(e)}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-blue-400 border border-white/10 text-xs font-semibold tracking-wide hover:border-blue-500/50 hover:text-blue-300 transition-all cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            <span>{t('footer.about')}</span>
          </a>

          {/* GitHub Profile Link */}
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 text-xs font-mono tracking-wider hover:border-blue-500/50 hover:text-blue-400 transition-all"
            title={t('navbar.githubTitle')}
          >
            <Github className="w-3.5 h-3.5 text-white/70" />
            <span>{t('navbar.github')}</span>
          </a>

          {/* Bookmarked / Saved Items — desktop/tablet only */}
          <button
            onClick={onOpenSavedDrawer}
            className="relative hidden sm:flex p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0"
            title={t('navbar.saved')}
          >
            <Bookmark className="w-4 h-4" />
            {savedProjects.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[1rem] h-4 px-0.5 bg-blue-600 text-white text-[9px] font-mono rounded-full flex items-center justify-center font-bold leading-none ring-2 ring-[#0D0D0D]">
                {savedProjects.length}
              </span>
            )}
          </button>

          <LanguageSwitcher />

          {/* Contact Link — desktop only; mobile uses hamburger menu */}
          <a
            href="/contact/"
            className="hidden md:flex p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-xs font-bold px-4 items-center gap-2 cursor-pointer shadow-lg shadow-blue-900/20"
          >
            {t('navbar.contact')}
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 sm:p-2 text-white/80 hover:bg-white/5 rounded-lg border border-white/5 shrink-0"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D0D0D] border-b border-white/5 px-4 py-4 space-y-3 w-full max-w-full overflow-x-hidden">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                onResetView();
                setMobileMenuOpen(false);
              }}
              className="text-left text-blue-400 font-medium py-1.5 text-sm"
            >
              {t('navbar.allProjectsCount', { count: allProjects.length })}
            </button>
            <button
              onClick={() => {
                onOpenSavedDrawer();
                setMobileMenuOpen(false);
              }}
              className="text-left text-white/70 hover:text-white py-1.5 text-sm flex items-center gap-2"
            >
              <Bookmark className="w-4 h-4" />
              {t('navbar.saved')}
              {savedProjects.length > 0 && (
                <span className="ml-auto min-w-[1.25rem] h-5 px-1 bg-blue-600 text-white text-[10px] font-mono rounded-full flex items-center justify-center font-bold">
                  {savedProjects.length}
                </span>
              )}
            </button>
            <a
              href="/guides/"
              className="text-left text-white/70 hover:text-white py-1.5 text-sm"
            >
              Guides
            </a>
            <a
              href="/about/"
              onClick={(e) => handleAboutClick(e, true)}
              className="text-left text-blue-400 font-medium py-1.5 text-sm flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              {t('footer.about')}
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-left text-white/70 hover:text-blue-400 py-1.5 text-sm flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              {t('navbar.mobileGithub')}
            </a>
            <a
              href="/contact/"
              className="text-left text-white/70 hover:text-white py-1.5 text-sm"
            >
              {t('navbar.contact')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
