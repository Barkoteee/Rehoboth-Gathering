import { useState } from 'react';
import { CalendarClock, Check, ArrowRight, Users } from 'lucide-react';
import { EventLayoutCategory, VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { VenueImage } from './VenueImage';

export interface EstimateConfig {
  eventType: EventLayoutCategory['id'];
  guests: number;
  durationHours: 5 | 8 | 10;
  includePhotoCorner: boolean;
}

interface ProposalCalculatorSectionProps {
  selectedEventType: EventLayoutCategory['id'];
  onChangeEventType: (id: EventLayoutCategory['id']) => void;
  onLockEstimate: (config: EstimateConfig) => void;
}

export function ProposalCalculatorSection({
  selectedEventType,
  onChangeEventType,
  onLockEstimate,
}: ProposalCalculatorSectionProps) {
  const [guests, setGuests] = useState(110);
  const [durationHours, setDurationHours] = useState<5 | 8 | 10>(8);
  const [includePhotoCorner, setIncludePhotoCorner] = useState(true);

  return (
    <section
      id="proposal"
      className="py-16 sm:py-20 px-4 sm:px-8 lg:px-10 max-w-[1600px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Real Venue Photography & Included Turnkey Highlights */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.1)]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF] mb-2">
              Tailored Event Proposals
            </p>
            <h2
              className="font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
            >
              Custom Turnkey Setup{' '}
              <span className="text-[#0D9488] dark:text-[#2DD4BF]">
                Built Around Your Gathering
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Outside food and caterers are welcome. Every booking includes padded chairs, round
              and banquet tables, white tablecloths, black runners, sound system, and kitchen
              access.
            </p>
          </div>

          <div className="mt-6 relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 dark:bg-slate-900">
            <VenueImage
              src={VENUE_IMAGES.hallReceptionBlack}
              alt="Rehoboth Gathering Place reception setup with black linens and floral centerpiece"
              className="w-full h-full object-cover"
              fallbackLabel="Main Hall Reception"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white text-xs">
              <span className="font-semibold">Round & Banquet Configurations</span>
              <span className="tabular-nums font-mono">{VENUE_INFO.chairsCount} Chairs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Proposal Configurator Card */}
        <div className="lg:col-span-7 rounded-[24px] bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-teal-900/40">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#2DD4BF]/20 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    Custom Proposal Request
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Direct quote from {VENUE_INFO.ownership.toLowerCase()} venue hosts
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="font-display font-bold text-base sm:text-lg text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                  {guests} Guests · {durationHours} Hours
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {includePhotoCorner ? 'Includes Photo-Booth Zone' : 'Standard Hall Setup'}
                </p>
              </div>
            </div>

            {/* Event Category & Duration Controls */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="calc-event-type"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Gathering Type
                </label>
                <select
                  id="calc-event-type"
                  value={selectedEventType}
                  onChange={(e) => onChangeEventType(e.target.value as EventLayoutCategory['id'])}
                  className="w-full rounded-xl border border-slate-200 dark:border-teal-900/60 bg-slate-50/70 dark:bg-[#101F1E] px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488] dark:focus:border-[#2DD4BF] transition-colors"
                >
                  <option value="weddings">Wedding Reception / Baby Shower</option>
                  <option value="milestones">Birthday, Anniversary / Celebration of Life</option>
                  <option value="corporate">Corporate Seminar, Conference / Fundraiser</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Preferred Rental Window
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#101F1E]">
                  {([5, 8, 10] as const).map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => setDurationHours(hrs)}
                      className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        durationHours === hrs
                          ? 'bg-white dark:bg-[#2DD4BF] text-slate-950 shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {hrs} hrs
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Guest Count Slider */}
            <div className="mt-5 rounded-xl bg-slate-50/80 dark:bg-[#101F1E] border border-slate-200/70 dark:border-teal-900/50 p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="calc-guest-range"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <Users className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span>Estimated Guest Count</span>
                </label>
                <span className="font-mono text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                  {guests} / 180 max
                </span>
              </div>
              <input
                id="calc-guest-range"
                type="range"
                min={30}
                max={180}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-[#0D9488] dark:accent-[#2DD4BF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-400 mt-1 tabular-nums">
                <span>30 intimate</span>
                <span>160 seated banquet</span>
                <span>180 full hall</span>
              </div>
            </div>

            {/* Included & Optional Checklist */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-slate-200/80 dark:border-teal-900/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Tables & Linens
                </span>
                <span className="text-[#0D9488] dark:text-[#2DD4BF] font-semibold inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Included
                </span>
              </div>
              <div className="rounded-xl border border-slate-200/80 dark:border-teal-900/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  AV & Kitchen
                </span>
                <span className="text-[#0D9488] dark:text-[#2DD4BF] font-semibold inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Included
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIncludePhotoCorner((v) => !v)}
                aria-pressed={includePhotoCorner}
                className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-medium transition-colors cursor-pointer ${
                  includePhotoCorner
                    ? 'border-[#0D9488] dark:border-[#2DD4BF] bg-[#2DD4BF]/10 text-slate-900 dark:text-white'
                    : 'border-slate-200/80 dark:border-teal-900/50 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#101F1E]'
                }`}
              >
                <span>Photo-Booth Spot</span>
                <span
                  className={
                    includePhotoCorner
                      ? 'text-[#0D9488] dark:text-[#2DD4BF] font-semibold'
                      : 'text-slate-400'
                  }
                >
                  {includePhotoCorner ? 'Included' : '+ Add'}
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onLockEstimate({
                eventType: selectedEventType,
                guests,
                durationHours,
                includePhotoCorner,
              })
            }
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer shadow-sm"
          >
            <span>Request Tailored Proposal for This Setup</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
