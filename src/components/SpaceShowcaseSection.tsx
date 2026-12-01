import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Crown, Heart, Users } from 'lucide-react';
import { EVENT_LAYOUT_CATEGORIES, EventLayoutCategory } from '../data/venueData';

interface SpaceShowcaseSectionProps {
  activeCategory: EventLayoutCategory['id'];
  onChangeCategory: (id: EventLayoutCategory['id']) => void;
  onConfigureEstimate: (id: EventLayoutCategory['id']) => void;
}

const CATEGORY_ICONS = {
  weddings: Heart,
  milestones: Crown,
  corporate: Users,
};

export function SpaceShowcaseSection({
  activeCategory,
  onChangeCategory,
  onConfigureEstimate,
}: SpaceShowcaseSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="spaces"
      className="py-16 sm:py-20 px-4 sm:px-8 lg:px-10 architectural-grid border-y border-slate-200/70 dark:border-teal-950/70"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF] mb-2">
            All-Inclusive Event Layouts
          </p>
          <h2
            className="font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            A Versatile Space Tailored to{' '}
            <span className="text-[#0D9488] dark:text-[#2DD4BF]">Every Celebration</span>
          </h2>
        </div>

        {/* Segmented Control Tabs */}
        <div className="mt-7 flex justify-center">
          <div
            role="tablist"
            aria-label="Event space configurations"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-white dark:bg-[#0C1616] border border-slate-200 dark:border-teal-900/50 shadow-sm"
          >
            {EVENT_LAYOUT_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onChangeCategory(category.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-slate-950 dark:bg-[#2DD4BF] text-white dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-teal-950/50'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#2DD4BF] dark:text-slate-950' : 'text-slate-400'
                    }`}
                  />
                  <span>{category.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Layout Spotlight spanning full container */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {EVENT_LAYOUT_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            const Icon = CATEGORY_ICONS[category.id];

            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onChangeCategory(category.id)}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'brand-card-surface text-white shadow-[0_24px_50px_-15px_rgba(13,148,136,0.45)] lg:-translate-y-2'
                    : 'bg-white dark:bg-[#0C1616] text-slate-900 dark:text-slate-100 border border-slate-200/90 dark:border-teal-900/50 hover:border-[#2DD4BF]/70 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isSelected
                          ? 'bg-white text-[#0D9488] shadow-sm'
                          : 'bg-[#2DD4BF]/15 text-[#0D9488] dark:text-[#2DD4BF]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {category.capacityLabel}
                    </span>
                  </div>

                  <h3
                    className={`font-display font-bold text-xl tracking-tight ${
                      isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {category.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {category.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-current/15">
                    {category.specs.map((spec) => (
                      <li
                        key={spec}
                        className={`flex items-start gap-2 text-xs sm:text-[13px] ${
                          isSelected ? 'text-white/95' : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isSelected ? 'text-slate-950 dark:text-[#5EEAD4]' : 'text-[#0D9488] dark:text-[#2DD4BF]'
                          }`}
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-current/15 flex items-center justify-between gap-3">
                  <span
                    className={`text-xs font-medium ${
                      isSelected ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {category.setupHighlight}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onConfigureEstimate(category.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-slate-950 text-white hover:bg-slate-800'
                        : 'bg-slate-100 dark:bg-[#101F1E] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-teal-950'
                    }`}
                  >
                    <span>Plan Event</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
