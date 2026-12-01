import { EVENT_GATHERING_TYPES, EventLayoutCategory, VENUE_INFO } from '../data/venueData';
import {
  Briefcase,
  Building,
  Cake,
  Calendar,
  CheckSquare,
  Heart,
  HeartHandshake,
  Users,
} from 'lucide-react';

interface EventMarqueeStripProps {
  onSelectGathering: (categoryId: EventLayoutCategory['id']) => void;
}

const GATHERING_ICONS: Record<string, typeof Heart> = {
  'wedding-receptions': Heart,
  'baby-showers': Users,
  'corporate-seminars': Building,
  'business-conferences': Briefcase,
  fundraisers: HeartHandshake,
  'celebration-of-life': CheckSquare,
  'birthday-parties': Cake,
  anniversaries: Calendar,
};

export function EventMarqueeStrip({ onSelectGathering }: EventMarqueeStripProps) {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-8 lg:px-10 w-full max-w-[1600px] mx-auto text-center">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight text-balance">
        Events We Host for Up to{' '}
        <span className="text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
          {VENUE_INFO.maxCapacity} Guests
        </span>
      </h2>

      <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
        {EVENT_GATHERING_TYPES.map((item) => {
          const Icon = GATHERING_ICONS[item.id] || CheckSquare;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGathering(item.categoryId)}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-white dark:bg-[#0C1616] border border-slate-200/90 dark:border-teal-900/50 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] hover:border-[#2DD4BF] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap overflow-hidden"
            >
              <Icon className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
