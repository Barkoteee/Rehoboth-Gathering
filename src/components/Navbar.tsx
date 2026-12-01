import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageRoute } from './HomeHighlightsSection';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onBookTour: () => void;
}

const NAV_LINKS: { label: string; page: Exclude<PageRoute, 'home'> }[] = [
  { label: 'Spaces', page: 'spaces' },
  { label: 'Proposal', page: 'proposal' },
  { label: 'Amenities', page: 'amenities' },
  { label: 'Gallery', page: 'gallery' },
];

export function Navbar({ currentPage, onNavigate, onBookTour }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastPortal, setScrolledPastPortal] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (currentPage !== 'home') {
        setScrolledPastPortal(true);
        return;
      }
      setScrolledPastPortal(window.scrollY > window.innerHeight * 1.15);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const useLightHeader = currentPage !== 'home' || scrolledPastPortal;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        useLightHeader
          ? 'bg-white/95 dark:bg-[#070E0E]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-teal-950/70 shadow-sm'
          : 'bg-slate-950/35 backdrop-blur-md border-b border-white/15'
      }`}
    >
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-8 px-4 sm:px-8 lg:px-10 h-14 sm:h-16">
        {/* Zone 1: Single-line Brand Wordmark -> navigates Home */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
          className={`flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
            useLightHeader
              ? 'text-slate-950 dark:text-white focus-visible:outline-[#0D9488]'
              : 'text-white focus-visible:outline-white'
          }`}
        >
          <BrandLogo size="sm" surface={useLightHeader ? 'auto' : 'dark'} />
          <span className="font-display font-bold text-[16px] sm:text-[17px] tracking-tight">
            Rehoboth Gathering Place
          </span>
        </button>

        {/* Zone 2: 4 concise single-line page navigation buttons */}
        <nav
          aria-label="Primary"
          className={`hidden lg:flex items-center gap-8 text-sm font-medium ${
            useLightHeader ? 'text-slate-700 dark:text-slate-200' : 'text-white/95'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => onNavigate(link.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#2DD4BF] after:transition-all after:duration-200 rounded ${
                  isActive
                    ? 'opacity-100 font-semibold text-[#0D9488] dark:text-[#2DD4BF] after:w-full'
                    : 'opacity-90 hover:opacity-100 after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTour}
            className="hidden sm:inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#2DD4BF] hover:bg-[#5EEAD4] text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Book a Tour</span>
            <span className="w-6 h-6 rounded-full bg-slate-950/12 flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
              useLightHeader
                ? 'bg-slate-950 dark:bg-[#2DD4BF] text-white dark:text-slate-950'
                : 'bg-white/15 text-white border border-white/25'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200 dark:border-teal-900/60 shadow-xl p-4 z-50">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('home');
              }}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-[#2DD4BF]/15 text-[#0D9488] dark:text-[#2DD4BF] font-semibold'
                  : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-teal-950/50'
              }`}
            >
              Home
            </button>
            {NAV_LINKS.map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(link.page);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === link.page
                    ? 'bg-[#2DD4BF]/15 text-[#0D9488] dark:text-[#2DD4BF] font-semibold'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-teal-950/50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookTour();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2DD4BF] text-slate-950 text-sm font-semibold hover:bg-[#5EEAD4] transition-colors cursor-pointer"
            >
              <span>Book a Tour</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
