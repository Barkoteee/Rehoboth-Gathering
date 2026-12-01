import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Star } from 'lucide-react';
import {
  GUEST_TESTIMONIALS,
  VENUE_GALLERY_PHOTOS,
  VENUE_INFO,
  VENUE_ZONES,
} from '../data/venueData';
import { VenueImage } from './VenueImage';

interface WalkInGallerySectionProps {
  activeZoneId: string;
  onSelectZone: (zoneId: string) => void;
  onBookTour: () => void;
}

export function WalkInGallerySection({
  activeZoneId,
  onSelectZone,
  onBookTour,
}: WalkInGallerySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [overridePhoto, setOverridePhoto] = useState<{ src: string; title: string } | null>(null);
  const activeZone = VENUE_ZONES.find((z) => z.id === activeZoneId) || VENUE_ZONES[0];

  const displayedSrc = overridePhoto ? overridePhoto.src : activeZone.image;
  const displayedTitle = overridePhoto ? overridePhoto.title : activeZone.name;

  const handleZoneClick = (zoneId: string) => {
    setOverridePhoto(null);
    onSelectZone(zoneId);
  };

  const handlePhotoClick = (photo: { src: string; title: string; zoneId: string }) => {
    onSelectZone(photo.zoneId);
    setOverridePhoto({ src: photo.src, title: photo.title });
  };

  return (
    <section
      id="walkthrough"
      className="py-16 sm:py-20 px-4 sm:px-8 lg:px-10 max-w-[1600px] mx-auto"
    >
      {/* Full-Width 12-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Walk-In Zone Navigator */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Venue Photo Tour
            </p>
            <h2
              className="font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Step Inside Every Room{' '}
              <span className="text-[#0D9488] dark:text-[#2DD4BF]">Before You Book</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Browse real photographs of our North Phoenix gathering space—from the main reception
              hall and photo-booth lounge to the prep kitchen, dressing suite, and dual restrooms.
            </p>

            {/* Interactive Walk-In Zone Buttons */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VENUE_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleZoneClick(zone.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 dark:bg-[#2DD4BF] text-white dark:text-slate-950 border-slate-950 dark:border-[#2DD4BF] shadow-md'
                        : 'bg-white dark:bg-[#0C1616] text-slate-900 dark:text-slate-100 border-slate-200/90 dark:border-teal-900/50 hover:border-[#2DD4BF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected
                            ? 'text-[#2DD4BF] dark:text-slate-950'
                            : 'text-[#0D9488] dark:text-[#2DD4BF]'
                        }`}
                      >
                        {zone.step}.
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected
                            ? 'text-slate-300 dark:text-slate-900'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Walk In
                      </span>
                    </div>
                    <p className="mt-1 font-display font-bold text-sm">{zone.name}</p>
                    <p
                      className={`mt-0.5 text-xs line-clamp-1 ${
                        isSelected
                          ? 'text-slate-300 dark:text-slate-900/80'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {zone.dimensions}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Zone Highlights */}
          <div className="mt-5 rounded-2xl bg-slate-50 dark:bg-[#0C1616] border border-slate-200/80 dark:border-teal-900/50 p-5">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {activeZone.summary}
            </p>
            <ul className="mt-3.5 space-y-2">
              {activeZone.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Large HD Walk-In Visual Card + Confirmation Strip */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="flex-1 rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)] flex flex-col">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
                  Zone {activeZone.step} · {activeZone.dimensions}
                </p>
                <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white truncate">
                  {displayedTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={onBookTour}
                className="px-3.5 py-1.5 rounded-full bg-[#2DD4BF]/20 text-[#0F766E] dark:text-[#2DD4BF] text-xs font-semibold hover:bg-[#2DD4BF]/35 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Tour in Person
              </button>
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={displayedSrc}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <VenueImage
                    src={displayedSrc}
                    alt={activeZone.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={displayedTitle}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-white/85">13647 N 32nd Street, Phoenix</p>
                      <p className="font-display font-semibold text-sm sm:text-base">
                        {displayedTitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Clean Confirmation Strip */}
          <div className="rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#2DD4BF]/20 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center">
                <Star className="w-4 h-4 fill-current" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                {VENUE_INFO.rating} Guest Rating
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                Praised for cleanliness & owner hospitality
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 3x3 HD Venue Photo Gallery */}
      <div className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
            Inside Rehoboth Gathering Place
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Select any photograph to inspect that room above
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VENUE_GALLERY_PHOTOS.map((photo) => {
            const isCurrent = displayedSrc === photo.src;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => handlePhotoClick(photo)}
                className={`group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-900 border-2 text-left transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-[#0D9488] dark:border-[#2DD4BF] shadow-lg'
                    : 'border-transparent hover:border-[#2DD4BF]'
                }`}
              >
                <VenueImage
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={photo.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                <span className="absolute bottom-3 left-3.5 right-3.5 text-xs sm:text-sm font-semibold text-white leading-snug">
                  {photo.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Attributable Guest Proof Strip */}
      <div className="mt-14 pt-12 border-t border-slate-200/80 dark:border-teal-950/70 grid grid-cols-1 md:grid-cols-3 gap-6">
        {GUEST_TESTIMONIALS.map((item) => (
          <blockquote
            key={item.author}
            className="rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/80 dark:border-teal-900/50 p-6 flex flex-col justify-between"
          >
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              “{item.quote}”
            </p>
            <footer className="mt-4 pt-3 border-t border-slate-100 dark:border-teal-900/40 flex items-center justify-between gap-2 text-xs">
              <span className="font-display font-bold text-slate-900 dark:text-white">
                {item.author}
              </span>
              <span className="text-slate-500 dark:text-slate-400">{item.event}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
