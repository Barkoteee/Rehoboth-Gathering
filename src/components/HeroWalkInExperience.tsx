import { FormEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, MapPin, Moon, Play, Sun } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { BrandLogo } from './BrandLogo';
import { VenueImage } from './VenueImage';

interface HeroWalkInExperienceProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenBooking: (prefillEmail?: string) => void;
  onNavigatePage: (page: 'spaces' | 'gallery' | 'amenities' | 'proposal') => void;
}

export function HeroWalkInExperience({
  theme,
  onToggleTheme,
  onOpenBooking,
  onNavigatePage,
}: HeroWalkInExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');
  const [stagePhase, setStagePhase] = useState<'hero' | 'entering' | 'inside'>('hero');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.16) {
      setStagePhase('hero');
    } else if (latest > 0.62) {
      setStagePhase('inside');
    } else {
      setStagePhase('entering');
    }
  });

  // 1. Hero entrance copy clears quickly before doors swing wide (0 -> 0.16)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1, 1.08]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -24]);

  // 2. Single Main Reception Hall behind the doors — bright and unobstructed as we step inside
  const roomScale = useTransform(scrollYProgress, [0, 0.92], [0.78, 1.06]);
  const roomOverlayOpacity = useTransform(scrollYProgress, [0.1, 0.6], [0.45, 0.12]);

  // 3. Doorframe threshold scales past the camera as you walk through it
  const frameScale = useTransform(scrollYProgress, [0.05, 0.72], [1, 1.42]);
  const frameOpacity = useTransform(scrollYProgress, [0.55, 0.76], [1, 0]);

  // 4. Double doors start CLOSED (opacity: 1) and physically swing open in 3D perspective
  const leftDoorRotate = useTransform(scrollYProgress, [0.06, 0.6], [0, -96]);
  const rightDoorRotate = useTransform(scrollYProgress, [0.06, 0.6], [0, 96]);
  const doorsOpacity = useTransform(scrollYProgress, [0.56, 0.7], [1, 0]);

  // 5. Minimal bottom action strip fades in cleanly once inside (no center dark box)
  const insideBarOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);
  const insideBarY = useTransform(scrollYProgress, [0.6, 0.8], [18, 0]);

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleQuickProposal = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    onOpenBooking(trimmed);
  };

  const scrollIntoHall = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const startTop = window.scrollY + rect.top;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: startTop + scrollableDistance * 0.9,
      behavior: 'smooth',
    });
  };

  if (prefersReducedMotion) {
    return (
      <section
        id="top"
        className="relative min-h-[84vh] pt-24 pb-16 px-4 sm:px-8 lg:px-10 brand-hero-surface flex items-center justify-center"
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <BrandLogo size="lg" surface="auto" className="mx-auto mb-5" />
          <p className="text-xs sm:text-sm font-medium text-slate-950/85 dark:text-teal-100 mb-3">
            {VENUE_INFO.address} · Up to {VENUE_INFO.maxCapacity} Guests
          </p>
          <h1
            className="font-display font-bold tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)' }}
          >
            Welcome to Rehoboth Gathering Place
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-950/85 dark:text-slate-100 max-w-2xl mx-auto">
            A modern, 2,500+ sq. ft. turnkey indoor event venue with tables, padded chairs,
            linens, pro audio, three HD screens, bridal suite, and commercial prep kitchen.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-6 py-3 rounded-full bg-slate-950 text-white text-sm font-semibold cursor-pointer"
            >
              Book a Tour
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-4 py-3 rounded-full bg-white/30 text-slate-950 text-sm font-semibold cursor-pointer"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Door-opening walk-in entrance to Rehoboth Gathering Place"
      className="relative h-[200vh] w-full bg-slate-950"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-slate-950">
        {/* Layer 1: Bright, completely unobstructed Main Reception Hall behind the doors */}
        <motion.div
          style={{ scale: roomScale }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <VenueImage
            src={VENUE_IMAGES.hallRoundBlue}
            alt="Inside Rehoboth Gathering Place Main Reception Hall"
            className="w-full h-full object-cover"
            fallbackLabel="Rehoboth Main Reception Hall"
          />
          <motion.div
            style={{ opacity: roomOverlayOpacity }}
            className="absolute inset-0 bg-slate-950"
          />
          {/* Gentle bottom edge scrim only for bottom text legibility */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
        </motion.div>

        {/* Layer 2: Physical Architectural Doorframe + 3D Double Doors */}
        <motion.div
          style={{ scale: frameScale, opacity: frameOpacity, perspective: '1500px' }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
          aria-hidden="true"
        >
          <div className="relative w-full h-full border-[12px] sm:border-[22px] border-[#0A3B38] dark:border-[#041B1A] shadow-[inset_0_0_80px_rgba(0,0,0,0.6)] flex overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-b from-[#2DD4BF]/40 to-transparent z-30" />

            {/* Left Door Panel */}
            <motion.div
              style={{
                rotateY: leftDoorRotate,
                opacity: doorsOpacity,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className="w-1/2 h-full bg-gradient-to-br from-[#0F766E]/94 via-[#14B8A6]/88 to-[#0D9488]/94 dark:from-[#062422]/96 dark:via-[#0B3B38]/92 dark:to-[#0F766E]/92 border-r-2 border-[#5EEAD4]/60 flex items-center justify-end p-5 sm:p-10 will-change-transform shadow-[12px_0_40px_rgba(0,0,0,0.45)]"
            >
              <div className="w-[78%] h-[78%] rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur-[6px] flex items-center justify-end pr-4 sm:pr-7 shadow-inner">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                  <div className="w-2 h-24 sm:h-32 rounded-full bg-gradient-to-b from-white/90 via-white/70 to-white/40 shadow-md" />
                </div>
              </div>
            </motion.div>

            {/* Right Door Panel */}
            <motion.div
              style={{
                rotateY: rightDoorRotate,
                opacity: doorsOpacity,
                transformOrigin: 'right center',
                transformStyle: 'preserve-3d',
              }}
              className="w-1/2 h-full bg-gradient-to-bl from-[#0F766E]/94 via-[#14B8A6]/88 to-[#0D9488]/94 dark:from-[#062422]/96 dark:via-[#0B3B38]/92 dark:to-[#0F766E]/92 border-l-2 border-[#5EEAD4]/60 flex items-center justify-start p-5 sm:p-10 will-change-transform shadow-[-12px_0_40px_rgba(0,0,0,0.45)]"
            >
              <div className="w-[78%] h-[78%] rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur-[6px] flex items-center justify-start pl-4 sm:pl-7 shadow-inner">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                  <div className="w-2 h-24 sm:h-32 rounded-full bg-gradient-to-b from-white/90 via-white/70 to-white/40 shadow-md" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 3: Foreground UI */}
        <div className="relative z-30 h-full w-full flex flex-col justify-between pt-20 pb-7 px-4 sm:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="h-2" />

          {/* Initial Hero standing outside the closed double doors */}
          <div className="relative flex-1 flex items-center justify-center">
            {stagePhase !== 'inside' && (
              <motion.div
                style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
                className={`w-full max-w-4xl mx-auto text-center ${
                  stagePhase === 'hero' ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <BrandLogo
                  size="lg"
                  surface="dark"
                  className="mx-auto mb-4 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                />

                <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-white/95 mb-3 drop-shadow">
                  <span>North Phoenix, AZ</span>
                  <span aria-hidden="true">·</span>
                  <span>Family-Owned Since {VENUE_INFO.established}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Up to {VENUE_INFO.maxCapacity} Guests</span>
                </div>

                <h1
                  className="font-display font-bold text-white tracking-tight leading-[1.06] text-balance mx-auto drop-shadow-[0_4px_20px_rgba(15,23,42,0.45)]"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 4.35rem)' }}
                >
                  Step Inside{' '}
                  <span className="text-[#5EEAD4]">Rehoboth</span>
                </h1>

                <p className="mt-4 max-w-2xl mx-auto text-base sm:text-[18px] text-white/95 leading-relaxed font-medium drop-shadow">
                  Scroll down to open the doors and walk into our 2,500+ sq. ft. modern gathering
                  hall—ready with padded chairs, linens, pro audio, three HD screens, and kitchen.
                </p>

                <form
                  onSubmit={handleQuickProposal}
                  noValidate
                  className="mt-7 max-w-md mx-auto flex items-center p-1.5 rounded-full bg-slate-950/40 backdrop-blur-md border border-white/40 shadow-md focus-within:bg-slate-950/60 transition-colors"
                >
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Your email for event proposal"
                    aria-label="Your email for event proposal"
                    className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 pl-4 pr-2 py-2 rounded-full bg-[#2DD4BF] text-slate-950 text-xs sm:text-sm font-semibold hover:bg-[#5EEAD4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Get Proposal</span>
                    <span className="w-6 h-6 rounded-full bg-slate-950/15 flex items-center justify-center">
                      <Play className="w-3 h-3 fill-current" />
                    </span>
                  </button>
                </form>

                {emailError && (
                  <p className="mt-2 text-xs font-semibold text-slate-950 bg-white/90 inline-block px-3 py-1 rounded-md">
                    {emailError}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={scrollIntoHall}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/85 hover:bg-slate-950 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border border-white/20"
                  >
                    <span>Open Doors & Enter</span>
                    <ArrowDown className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  </button>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-md"
                  >
                    {theme === 'dark' ? (
                      <>
                        <Sun className="w-3.5 h-3.5 text-[#5EEAD4]" />
                        <span>Light Mode</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5 text-white" />
                        <span>Dark Mode</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Clean Bottom Edge Info + Actions once inside (leaves entire room center clear & open) */}
          <div className="w-full space-y-4">
            <motion.div
              style={{ opacity: insideBarOpacity, y: insideBarY }}
              className={`flex flex-wrap items-end justify-between gap-4 text-white ${
                stagePhase === 'inside' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5EEAD4] drop-shadow">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{VENUE_INFO.address}</span>
                </div>
                <h2 className="mt-1 font-display font-bold text-xl sm:text-3xl tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                  Main Reception Hall · {VENUE_INFO.squareFeet} Sq. Ft.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2DD4BF] hover:bg-[#5EEAD4] text-slate-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                >
                  <span>Book a Tour</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('spaces')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-slate-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                >
                  <span>View Spaces</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('gallery')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-slate-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                >
                  <span>Photo Gallery</span>
                </button>
              </div>
            </motion.div>

            {/* Bottom Scroll Cue & Progress Bar */}
            <div className="w-full max-w-xl mx-auto">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/90 mb-2 px-1 drop-shadow">
                <span>Outside Doors</span>
                <span>Scroll to open doors & enter room</span>
                <span>Inside Hall</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
                <motion.div
                  style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#2DD4BF]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
