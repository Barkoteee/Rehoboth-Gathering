import { FormEvent, useState } from 'react';
import { Mail, MapPin, Moon, Phone, Play, Sun } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { BrandLogo } from './BrandLogo';
import { PageRoute } from './HomeHighlightsSection';

interface BottomCtaAndFooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenBooking: (prefillEmail?: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function BottomCtaAndFooter({
  theme,
  onToggleTheme,
  onOpenBooking,
  onNavigate,
}: BottomCtaAndFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onOpenBooking(trimmed);
  };

  return (
    <div className="mt-8">
      {/* Full-Width Luminous Brand CTA Banner */}
      <section className="px-4 sm:px-8 lg:px-10 max-w-[1600px] mx-auto">
        <div className="relative overflow-hidden rounded-[28px] brand-banner-surface px-6 py-12 sm:py-16 text-center shadow-[0_24px_55px_-20px_rgba(13,148,136,0.38)]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -left-16 -bottom-16 w-72 h-72 rounded-[36px] bg-white/10 rotate-12 border border-white/15" />
            <div className="absolute -right-12 -top-12 w-72 h-72 rounded-[36px] bg-teal-950/15 -rotate-12 border border-white/15" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)' }}
            >
              Reserve Your Date at Rehoboth Gathering Place
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-950/85 dark:text-slate-100/90 font-medium">
              Check calendar availability or schedule a private tour at 13647 N 32nd St.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 max-w-md mx-auto flex items-center p-1.5 rounded-full bg-white/35 dark:bg-slate-950/45 backdrop-blur-md border border-white/45 dark:border-teal-400/30 shadow-sm focus-within:bg-white/50 dark:focus-within:bg-slate-950/65 transition-colors"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Your email address"
                aria-label="Your email address"
                className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-slate-950 dark:text-white placeholder:text-slate-900/65 dark:placeholder:text-slate-300/75 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 pl-4 pr-2 py-2 rounded-full bg-slate-950 dark:bg-[#2DD4BF] text-white dark:text-slate-950 text-xs sm:text-sm font-semibold hover:bg-slate-800 dark:hover:bg-[#5EEAD4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Check Date</span>
                <span className="w-6 h-6 rounded-full bg-white/15 dark:bg-slate-950/15 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current" />
                </span>
              </button>
            </form>

            {error && (
              <p className="mt-2 text-xs font-semibold text-slate-950 bg-white/85 inline-block px-3 py-1 rounded-md">
                {error}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="mt-14 bg-white dark:bg-[#091212] border-t border-slate-200/80 dark:border-teal-950/70">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-slate-950 dark:text-white cursor-pointer"
            >
              <BrandLogo size="sm" />
              <span className="font-display font-bold text-lg tracking-tight">
                {VENUE_INFO.name}
              </span>
            </button>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
              Family-owned modern event venue in North Phoenix, established in 2023. Over 2,500 sq.
              ft. of turnkey gathering space for up to 180 guests.
            </p>
            <button
              type="button"
              onClick={onToggleTheme}
              className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-teal-900/60 bg-slate-50 dark:bg-[#101F1E] text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#2DD4BF] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  <span>Switch to Light Theme</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Switch to Dark Theme</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  Home & Entrance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('spaces')}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  Event Spaces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('proposal')}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  Custom Proposal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('amenities')}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  Included Amenities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                >
                  Photo Gallery
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Visit & Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>{VENUE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <a
                  href="tel:4802732388"
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors tabular-nums"
                >
                  {VENUE_INFO.phonePrimary}
                </a>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  /
                </span>
                <a
                  href="tel:6024127376"
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors tabular-nums"
                >
                  {VENUE_INFO.phoneSecondary}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <a
                  href={`mailto:${VENUE_INFO.email}`}
                  className="hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors break-all"
                >
                  {VENUE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-teal-950/60">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>© {new Date().getFullYear()} Rehoboth Gathering Place. All rights reserved.</span>
            <span>{VENUE_INFO.hoursNote}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
