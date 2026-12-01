export interface EventLayoutCategory {
  id: 'weddings' | 'milestones' | 'corporate';
  tabLabel: string;
  title: string;
  subtitle: string;
  capacityLabel: string;
  setupHighlight: string;
  description: string;
  specs: string[];
}

export interface VenueZone {
  id: string;
  step: string;
  name: string;
  dimensions: string;
  summary: string;
  highlights: string[];
  image: string;
  secondaryImage?: string;
  imageAlt: string;
}

export interface AmenityNode {
  id: string;
  zoneId: string;
  title: string;
  detail: string;
  position: 'top-left' | 'bottom-left' | 'top-right' | 'bottom-right';
  metric: string;
  image: string;
}

export const VENUE_INFO = {
  name: 'Rehoboth Gathering Place',
  shortName: 'Rehoboth',
  established: '2023',
  ownership: 'Family-Owned & Operated',
  address: '13647 N 32nd Street, Phoenix, AZ 85032',
  area: 'North Phoenix · Paradise Valley Corridor',
  phonePrimary: '(480) 273-2388',
  phoneSecondary: '(602) 412-7376',
  email: 'rehobothgatheringplace@gmail.com',
  squareFeet: '2,500+',
  seatedCapacity: 160,
  maxCapacity: 180,
  chairsCount: '200+',
  rating: '4.6 / 5',
  hoursNote: 'Flexible Event Scheduling · Tours by Appointment',
};

export const VENUE_IMAGES = {
  hallRoundBlue: '/assets/venue/hall_round_blue.jpg',
  hallBanquetRed: '/assets/venue/hall_banquet_red.jpg',
  hallReceptionBlack: '/assets/venue/hall_reception_black.jpg',
  photoBoothArea: '/assets/venue/photo_booth_area.jpg',
  dressingSuite: '/assets/venue/dressing_suite.jpg',
  kitchenServing: '/assets/venue/kitchen_serving.jpg',
  kitchenAppliances: '/assets/venue/kitchen_appliances.jpg',
  restroomPrimary: '/assets/venue/restroom_primary.jpg',
  restroomSecondary: '/assets/venue/restroom_secondary.jpg',
};

// Exact 8 event categories from Rehoboth Gathering Place website
export const EVENT_GATHERING_TYPES = [
  { id: 'wedding-receptions', label: 'Wedding Receptions', categoryId: 'weddings' as const },
  { id: 'baby-showers', label: 'Baby Showers', categoryId: 'weddings' as const },
  { id: 'corporate-seminars', label: 'Corporate Seminars', categoryId: 'corporate' as const },
  { id: 'business-conferences', label: 'Business Conferences', categoryId: 'corporate' as const },
  { id: 'fundraisers', label: 'Fundraisers', categoryId: 'corporate' as const },
  { id: 'celebration-of-life', label: 'Celebration of Life', categoryId: 'milestones' as const },
  { id: 'birthday-parties', label: 'Birthday Parties', categoryId: 'milestones' as const },
  { id: 'anniversaries', label: 'Anniversaries', categoryId: 'milestones' as const },
];

export const EVENT_LAYOUT_CATEGORIES: EventLayoutCategory[] = [
  {
    id: 'weddings',
    tabLabel: 'Weddings & Showers',
    title: 'Wedding Receptions & Showers',
    subtitle: 'Turnkey Ceremony & Banquet Flow',
    capacityLabel: 'Up to 160 Seated · 180 Max',
    setupHighlight: 'Bridal Suite & Dance Floor Included',
    description:
      'Host wedding receptions, baby showers, and bridal celebrations with crisp white tablecloths, black runners, custom chair sashes, and a private dressing room ready upon arrival.',
    specs: [
      '200+ padded chairs with fitted linen covers',
      'Private dressing suite with full-length mirror & vanity',
      'Full-size dance floor & ambient fairy lighting',
    ],
  },
  {
    id: 'milestones',
    tabLabel: 'Milestones & Celebrations',
    title: 'Birthdays, Anniversaries & Tributes',
    subtitle: 'Designed for Family Gatherings',
    capacityLabel: 'Up to 180 Guests · Outside Catering',
    setupHighlight: 'Photo-Booth Area & Commercial Kitchen',
    description:
      'Gather for birthday parties, anniversaries, and celebrations of life with round and banquet tables, three wall-mounted HD displays for photo tributes, and spacious prep facilities.',
    specs: [
      'Dedicated photo-booth & balloon arch staging zone',
      'Three Full HD TVs with HDMI tribute playback',
      'Spacious catering kitchen with commercial fridge',
    ],
  },
  {
    id: 'corporate',
    tabLabel: 'Seminars, Conferences & Fundraisers',
    title: 'Corporate Seminars & Fundraisers',
    subtitle: 'Presentation & Community Ready',
    capacityLabel: 'Flexible Seating · On-Site Parking',
    setupHighlight: 'Pro Sound System & Wireless Mic',
    description:
      'Configure the 2,500+ sq. ft. hall for business conferences, corporate seminars, church functions, or community fundraisers with built-in mixing audio and high-speed Wi-Fi.',
    specs: [
      'Built-in speakers, mixer & wireless microphone',
      'Three wall-mounted HD displays via HDMI',
      'Complimentary high-speed Wi-Fi & flexible hours',
    ],
  },
];

export const AMENITY_NODES: AmenityNode[] = [
  {
    id: 'kitchen',
    zoneId: 'prep-kitchen',
    title: 'Catering Prep Kitchen',
    detail: 'Spacious counters, microwave, chafing setup & commercial refrigerator. Outside caterers welcome.',
    position: 'top-left',
    metric: 'Outside Food OK',
    image: VENUE_IMAGES.kitchenServing,
  },
  {
    id: 'suite',
    zoneId: 'bridal-suite',
    title: 'Private Dressing Suite',
    detail: 'Secluded room with sofa, vanity table, and full-size mirror for bridal prep or VIP staging.',
    position: 'bottom-left',
    metric: 'Full-Size Mirror',
    image: VENUE_IMAGES.dressingSuite,
  },
  {
    id: 'audio',
    zoneId: 'dance-av',
    title: 'Photo Area & 3 HD TVs',
    detail: 'Dedicated photo-booth backdrop corner, three HDMI-linked Full HD TVs, mixer & wireless mic.',
    position: 'top-right',
    metric: '3 HDMI Displays',
    image: VENUE_IMAGES.photoBoothArea,
  },
  {
    id: 'restrooms',
    zoneId: 'restrooms',
    title: 'Dual Modern Restrooms',
    detail: 'Immaculately maintained primary and secondary guest restrooms steps from the main hall.',
    position: 'bottom-right',
    metric: '2 Guest Suites',
    image: VENUE_IMAGES.restroomPrimary,
  },
];

export const VENUE_ZONES: VenueZone[] = [
  {
    id: 'main-hall',
    step: '01',
    name: 'Main Reception Hall',
    dimensions: '2,500+ Sq. Ft. · 160 Seated / 180 Max',
    summary:
      'Remodeled into a bright, spotless indoor banquet hall featuring white draped curtains, warm string lighting, ceiling fans, and customizable table arrangements.',
    highlights: [
      '200+ padded chairs with fitted white covers & sashes',
      'Round and rectangular tables with white or black linens',
      'Three wall-mounted Full HD TVs visible across the hall',
    ],
    image: VENUE_IMAGES.hallRoundBlue,
    secondaryImage: VENUE_IMAGES.hallBanquetRed,
    imageAlt: 'Rehoboth Gathering Place main reception hall with covered chairs, sashes, string lights, and mounted HD TVs',
  },
  {
    id: 'dance-av',
    step: '02',
    name: 'Photo-Booth & Gathering Lounge',
    dimensions: 'Full-Size Floor · Backdrop Zone · Pro Audio',
    summary:
      'An open, sunlit reception and photo-booth zone framed by sheer curtains and warm perimeter lighting—ready for balloon arches, portrait backdrops, and dancing.',
    highlights: [
      'Dedicated photo-booth area with open floor space',
      'Speakers, audio mixer & wireless microphone included',
      'Seating accents and easy flow into the main dining hall',
    ],
    image: VENUE_IMAGES.photoBoothArea,
    secondaryImage: VENUE_IMAGES.hallReceptionBlack,
    imageAlt: 'Rehoboth Gathering Place photo-booth and open reception lounge area',
  },
  {
    id: 'prep-kitchen',
    step: '03',
    name: 'Spacious Prep Kitchen',
    dimensions: 'Commercial Refrigerator · Dual Serving Counters',
    summary:
      'A full-length catering prep room equipped with wide countertops for buffet chafing dishes, microwave, sink, and full-size stainless refrigeration.',
    highlights: [
      'Commercial-size refrigerator and secondary freezer space',
      'Long granite-look counters for plating and buffet staging',
      'Outside food, family dishes, and preferred caterers welcome',
    ],
    image: VENUE_IMAGES.kitchenServing,
    secondaryImage: VENUE_IMAGES.kitchenAppliances,
    imageAlt: 'Rehoboth Gathering Place catering prep kitchen with wide serving counters and refrigerator',
  },
  {
    id: 'bridal-suite',
    step: '04',
    name: 'Private Dressing Suite',
    dimensions: 'Full-Size Mirror · Vanity & Lounge Seating',
    summary:
      'A cozy private suite tucked just off the hall with a vanity desk, plush seating, soft string lights, and a tall full-length mirror for getting ready.',
    highlights: [
      'Full-length floor mirror and illuminated vanity station',
      'Comfortable sofa and accent armchair for bridal party or VIPs',
      'Private lockable space for attire, gifts, and preparation',
    ],
    image: VENUE_IMAGES.dressingSuite,
    imageAlt: 'Rehoboth Gathering Place private dressing suite with full-length mirror, vanity, and lounge seating',
  },
  {
    id: 'restrooms',
    step: '05',
    name: 'Primary & Secondary Restrooms',
    dimensions: 'Two Dedicated Guest Suites',
    summary:
      'Clean, modern primary and secondary guest restrooms featuring updated vanities, bright vanity lighting, and wood-plank flooring.',
    highlights: [
      'Two separate restrooms to comfortably serve up to 180 guests',
      'Modern vanities, bright sconce lighting & touch-free dispensers',
      'Spotlessly maintained before and throughout every booking',
    ],
    image: VENUE_IMAGES.restroomPrimary,
    secondaryImage: VENUE_IMAGES.restroomSecondary,
    imageAlt: 'Rehoboth Gathering Place modern guest restroom with white vanity and mirror',
  },
];

export const VENUE_GALLERY_PHOTOS = [
  {
    src: VENUE_IMAGES.hallRoundBlue,
    title: 'Main Hall · Round & Banquet Tables',
    zoneId: 'main-hall',
  },
  {
    src: VENUE_IMAGES.hallBanquetRed,
    title: 'Main Hall · Custom Chair Sashes',
    zoneId: 'main-hall',
  },
  {
    src: VENUE_IMAGES.hallReceptionBlack,
    title: 'Main Hall · Black Linen Reception',
    zoneId: 'main-hall',
  },
  {
    src: VENUE_IMAGES.photoBoothArea,
    title: 'Photo-Booth & Lounge Area',
    zoneId: 'dance-av',
  },
  {
    src: VENUE_IMAGES.dressingSuite,
    title: 'Private Bridal & VIP Dressing Suite',
    zoneId: 'bridal-suite',
  },
  {
    src: VENUE_IMAGES.kitchenServing,
    title: 'Prep Kitchen · Buffet & Serving Line',
    zoneId: 'prep-kitchen',
  },
  {
    src: VENUE_IMAGES.kitchenAppliances,
    title: 'Prep Kitchen · Commercial Fridge',
    zoneId: 'prep-kitchen',
  },
  {
    src: VENUE_IMAGES.restroomPrimary,
    title: 'Primary Guest Restroom',
    zoneId: 'restrooms',
  },
  {
    src: VENUE_IMAGES.restroomSecondary,
    title: 'Secondary Guest Restroom',
    zoneId: 'restrooms',
  },
];

export const GUEST_TESTIMONIALS = [
  {
    quote:
      'Immaculately clean and thoughtfully laid out. Having the padded chairs, linens, sound system, and huge kitchen fridge already included made our celebration effortless.',
    author: 'Elena & Marco Ramirez',
    event: 'Anniversary · 150 Guests',
  },
  {
    quote:
      'The owners made our family wedding reception seamless from our first tour to cleanup. Guests loved the modern lighting, photo area, and easy 32nd Street parking.',
    author: 'Rachel Thompson',
    event: 'Wedding Reception · 135 Guests',
  },
  {
    quote:
      'We host our community fundraisers and regional seminars here—the three HDMI screens, wireless mic, and wide kitchen counters work flawlessly every time.',
    author: 'Pastor David Mensah',
    event: 'Seminar & Fundraiser · 110 Guests',
  },
];
