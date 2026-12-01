import { ArrowRight, Building2, Camera, CheckCircle2, FileText, MapPin, Star } from 'lucide-react';
import { GUEST_TESTIMONIALS, VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { VenueImage } from './VenueImage';

export type PageRoute = 'home' | 'spaces' | 'proposal' | 'amenities' | 'gallery';

interface HomeHighlightsSectionProps {
  onNavigatePage: (page: PageRoute) => void;
  onBookTour: () => void;
}

export function HomeHighlightsSection({
  onNavigatePage,
  onBookTour,
}: HomeHighlightsSectionProps) {
  return (
    <section className="py-14 sm:py-16 px-4 sm:px-8 lg:px-10 max-w-[1600px] mx-auto">
      {/* Focused Overview Cards leading to dedicated Navigation Bar pages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-6 sm:p-7 flex flex-col justify-between shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)]">
          <div>
            <div className="w-10 h-10 rounded-full bg-[#2DD4BF]/20 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
              Flexible Space & Seating
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Over {VENUE_INFO.squareFeet} sq. ft. accommodating up to {VENUE_INFO.maxCapacity}{' '}
              guests ({VENUE_INFO.seatedCapacity} comfortably seated), with {VENUE_INFO.chairsCount}{' '}
              padded covered chairs and white/black table linens included.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('spaces')}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer self-start"
          >
            <span>Explore Event Spaces</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-6 sm:p-7 flex flex-col justify-between shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)]">
          <div>
            <div className="w-10 h-10 rounded-full bg-[#2DD4BF]/20 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center mb-4">
              <Camera className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
              Turnkey Kitchen, Suite & AV
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Includes a spacious catering prep kitchen with commercial refrigerator, private
              bridal dressing suite with full mirror, photo-booth zone, sound system, and three
              HD TVs.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigatePage('amenities')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
            >
              <span>View Amenities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:underline cursor-pointer"
            >
              <span>Photo Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl brand-card-surface text-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_45px_-18px_rgba(13,148,136,0.45)]">
          <div>
            <div className="w-10 h-10 rounded-full bg-white text-[#0D9488] flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl">
              Outside Catering & Direct Proposals
            </h3>
            <p className="mt-2 text-sm text-white/90 leading-relaxed">
              Bring your own caterers and decor. Located at {VENUE_INFO.address} with
              complimentary Wi-Fi and on-site parking.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('proposal')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span>Build Proposal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onBookTour}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Schedule Tour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Location & Featured Interior Split */}
      <div className="mt-10 rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            <MapPin className="w-4 h-4" />
            <span>{VENUE_INFO.area}</span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 dark:text-white tracking-tight">
            Family-Owned Hospitality Since {VENUE_INFO.established}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Completely remodeled into a clean, versatile venue that respects your budget. Guests
            consistently highlight our spotless kitchen, private prep room, and attentive
            owner support.
          </p>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
              <span>{VENUE_INFO.rating} Guest Rating</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
              <span>Dedicated On-Site Parking</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
              <span>3 Full HD TVs via HDMI</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
              <span>Private Tours by Appointment</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 dark:bg-slate-900">
          <VenueImage
            src={VENUE_IMAGES.hallBanquetRed}
            alt="Rehoboth Gathering Place Main Hall Banquet View"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
              <Star className="w-4 h-4 text-[#2DD4BF] fill-current" />
              <span>{VENUE_INFO.address}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('gallery')}
              className="px-3.5 py-1.5 rounded-full bg-white text-slate-950 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
            >
              See All 9 Photos
            </button>
          </div>
        </div>
      </div>

      {/* Compact Guest Reviews */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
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
