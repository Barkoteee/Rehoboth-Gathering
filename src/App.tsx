import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroWalkInExperience } from './components/HeroWalkInExperience';
import { EventMarqueeStrip } from './components/EventMarqueeStrip';
import { HomeHighlightsSection, PageRoute } from './components/HomeHighlightsSection';
import { SpaceShowcaseSection } from './components/SpaceShowcaseSection';
import {
  EstimateConfig,
  ProposalCalculatorSection,
} from './components/ProposalCalculatorSection';
import { AmenitiesHubSection } from './components/AmenitiesHubSection';
import { WalkInGallerySection } from './components/WalkInGallerySection';
import { BottomCtaAndFooter } from './components/BottomCtaAndFooter';
import { BookingModal } from './components/BookingModal';
import { EventLayoutCategory } from './data/venueData';

const VALID_PAGES: PageRoute[] = ['home', 'spaces', 'proposal', 'amenities', 'gallery'];

function getPageFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [selectedCategory, setSelectedCategory] =
    useState<EventLayoutCategory['id']>('weddings');
  const [activeZoneId, setActiveZoneId] = useState<string>('main-hall');
  const [modalOpen, setModalOpen] = useState(false);
  const [prefillEmail, setPrefillEmail] = useState('');
  const [activeEstimate, setActiveEstimate] = useState<EstimateConfig | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('rehoboth-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigateToPage = (page: PageRoute) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '#home' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleOpenBooking = (email?: string) => {
    if (email) setPrefillEmail(email);
    setModalOpen(true);
  };

  const handleSelectGatheringFromStrip = (categoryId: EventLayoutCategory['id']) => {
    setSelectedCategory(categoryId);
    navigateToPage('spaces');
  };

  const handleConfigureEstimate = (categoryId: EventLayoutCategory['id']) => {
    setSelectedCategory(categoryId);
    navigateToPage('proposal');
  };

  const handleSelectZoneAndOpenGallery = (zoneId: string) => {
    setActiveZoneId(zoneId);
    navigateToPage('gallery');
  };

  const handleLockEstimate = (config: EstimateConfig) => {
    setActiveEstimate(config);
    setModalOpen(true);
  };

  const subPageLabel =
    currentPage === 'spaces'
      ? 'Event Spaces & Seating'
      : currentPage === 'proposal'
        ? 'Custom Event Proposal'
        : currentPage === 'amenities'
          ? 'Included Amenities'
          : 'Venue Photo Gallery';

  return (
    <div className="min-h-screen bg-[#F6F9FA] dark:bg-[#070E0E] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateToPage}
        onBookTour={() => handleOpenBooking()}
      />

      <main>
        {currentPage === 'home' ? (
          <>
            <HeroWalkInExperience
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenBooking={handleOpenBooking}
              onNavigatePage={navigateToPage}
            />

            <EventMarqueeStrip onSelectGathering={handleSelectGatheringFromStrip} />

            <HomeHighlightsSection
              onNavigatePage={navigateToPage}
              onBookTour={() => handleOpenBooking()}
            />
          </>
        ) : (
          <div className="pt-20 sm:pt-24">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 pb-2 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateToPage('home')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {subPageLabel}
              </span>
            </div>

            {currentPage === 'spaces' && (
              <>
                <SpaceShowcaseSection
                  activeCategory={selectedCategory}
                  onChangeCategory={setSelectedCategory}
                  onConfigureEstimate={handleConfigureEstimate}
                />
                <EventMarqueeStrip onSelectGathering={handleSelectGatheringFromStrip} />
              </>
            )}

            {currentPage === 'proposal' && (
              <ProposalCalculatorSection
                selectedEventType={selectedCategory}
                onChangeEventType={setSelectedCategory}
                onLockEstimate={handleLockEstimate}
              />
            )}

            {currentPage === 'amenities' && (
              <AmenitiesHubSection onSelectZone={handleSelectZoneAndOpenGallery} />
            )}

            {currentPage === 'gallery' && (
              <WalkInGallerySection
                activeZoneId={activeZoneId}
                onSelectZone={setActiveZoneId}
                onBookTour={() => handleOpenBooking()}
              />
            )}
          </div>
        )}
      </main>

      <BottomCtaAndFooter
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenBooking={handleOpenBooking}
        onNavigate={navigateToPage}
      />

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefillEmail={prefillEmail}
        estimate={activeEstimate}
      />
    </div>
  );
}
