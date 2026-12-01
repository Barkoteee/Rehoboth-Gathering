import { AMENITY_NODES, VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { Monitor, Bath, DoorOpen, Utensils } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { VenueImage } from './VenueImage';

interface AmenitiesHubSectionProps {
  onSelectZone: (zoneId: string) => void;
}

const NODE_ICONS: Record<string, typeof Utensils> = {
  kitchen: Utensils,
  suite: DoorOpen,
  audio: Monitor,
  restrooms: Bath,
};

export function AmenitiesHubSection({ onSelectZone }: AmenitiesHubSectionProps) {
  const leftNodes = AMENITY_NODES.filter(
    (n) => n.position === 'top-left' || n.position === 'bottom-left'
  );
  const rightNodes = AMENITY_NODES.filter(
    (n) => n.position === 'top-right' || n.position === 'bottom-right'
  );

  return (
    <section
      id="amenities"
      className="py-16 sm:py-20 px-4 sm:px-8 lg:px-10 architectural-grid border-y border-slate-200/70 dark:border-teal-950/70"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            Included Amenities
          </p>
          <h2
            className="font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            Everything Ready From{' '}
            <span className="text-[#0D9488] dark:text-[#2DD4BF]">Guest Arrival</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore our real on-site spaces—from the catering prep kitchen and private dressing
            suite to the photo-booth lounge and modern guest restrooms.
          </p>
        </div>

        {/* Full-Width Hub-and-Spoke Architecture with HD amenity thumbnails */}
        <div className="relative mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <svg
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            viewBox="0 0 1440 420"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M420 105 C510 105, 500 210, 560 210"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M420 315 C510 315, 500 210, 560 210"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M1020 105 C930 105, 940 210, 880 210"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M1020 315 C930 315, 940 210, 880 210"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Left Satellite Amenity Cards */}
          <div className="lg:col-span-4 space-y-5 relative z-10">
            {leftNodes.map((node) => {
              const Icon = NODE_ICONS[node.id] || Utensils;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectZone(node.zoneId)}
                  className="w-full text-left rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-4 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.1)] hover:border-[#2DD4BF] transition-colors cursor-pointer group flex items-center gap-4"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0">
                    <VenueImage
                      src={node.image}
                      alt={node.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={node.title}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                        {node.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {node.detail}
                    </p>
                    <span className="mt-1.5 inline-block text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                      {node.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Center Hub Card */}
          <div className="lg:col-span-4 relative z-10">
            <div className="rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 shadow-[0_24px_55px_-20px_rgba(13,148,136,0.25)] p-5 text-center">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 dark:bg-slate-900 mb-4">
                <VenueImage
                  src={VENUE_IMAGES.hallBanquetRed}
                  alt="Rehoboth Gathering Place Main Hall Banquet Setup"
                  className="w-full h-full object-cover"
                  fallbackLabel="Rehoboth Main Hall"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="font-semibold">Main Reception Hall</span>
                  <span className="tabular-nums font-mono">{VENUE_INFO.squareFeet} sq ft</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2">
                <BrandLogo size="xs" />
                <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">
                  Rehoboth Venue Hub
                </h3>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
                <div className="rounded-xl bg-slate-50 dark:bg-[#101F1E] border border-slate-100 dark:border-teal-900/40 p-3">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Complimentary</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                    Wi-Fi & Parking
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-[#101F1E] border border-slate-100 dark:border-teal-900/40 p-3">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Seating & Linens</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                    200+ Padded Chairs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Satellite Amenity Cards */}
          <div className="lg:col-span-4 space-y-5 relative z-10">
            {rightNodes.map((node) => {
              const Icon = NODE_ICONS[node.id] || Monitor;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectZone(node.zoneId)}
                  className="w-full text-left rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-4 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.1)] hover:border-[#2DD4BF] transition-colors cursor-pointer group flex items-center gap-4"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0">
                    <VenueImage
                      src={node.image}
                      alt={node.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={node.title}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                        {node.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {node.detail}
                    </p>
                    <span className="mt-1.5 inline-block text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                      {node.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
