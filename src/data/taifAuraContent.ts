/**
 * ============================================================================
 * TAIF AURA (الطائف أورا) — CENTRALIZED CONTENT & CONFIGURATION FILE
 * ============================================================================
 * HOW TO EDIT THIS FILE:
 * 1. COLORS: Edit `PALETTE` below (and matching CSS variables in `src/index.css`).
 * 2. IMAGES: Replace any `imageUrl` or `galleryImages` entries with your own
 *    hosted photo paths (e.g. "/images/ferris-wheel.jpg"). By default, rich
 *    lavender & violet SVG illustrations are provided so the app works with
 *    zero broken images out of the box.
 * 3. CONTACT DETAILS: Edit `FOOTER_CONTENT.contact` and `FOOTER_CONTENT.socials`.
 * 4. CHAPTERS & COPY: All Arabic strings below match the exact approved copy.
 * ============================================================================
 */

export const PALETTE = {
  deepNightViolet: '#1A1033', // Main background
  royalPurple: '#4B2A8F',     // Structural surfaces & mid-tones
  vividViolet: '#7C4DFF',     // Primary interactive highlights
  lavender: '#B79CFF',        // Secondary glow & accents
  softLavender: '#DCCEFF',    // Muted body text & borders
  paleLilacGlow: '#F3EEFF',   // Crisp headings & primary text
  accentGlow: '#D17BFF',      // Neon signs, lights, fireworks only
} as const;

/**
 * Helper that builds a rich lavender/purple nighttime amusement-park SVG data URI
 * so every slide and zone modal has atmospheric artwork in the exact palette.
 * Swap with real image URLs (e.g., '/assets/slide-1.jpg') when photography is ready.
 */
function createLavenderSceneSvg(
  variant: 'ferris' | 'coaster' | 'carousel' | 'boulevard' | 'fireworks' | 'zoneA' | 'zoneB',
  titleText: string
): string {
  const scenes: Record<string, string> = {
    ferris: `
      <circle cx="800" cy="460" r="240" fill="none" stroke="#D17BFF" stroke-width="5" opacity="0.85"/>
      <circle cx="800" cy="460" r="200" fill="none" stroke="#B79CFF" stroke-width="2" stroke-dasharray="10 8" opacity="0.65"/>
      <circle cx="800" cy="460" r="22" fill="#F3EEFF" />
      <g stroke="#7C4DFF" stroke-width="2" opacity="0.7">
        <line x1="800" y1="220" x2="800" y2="700"/>
        <line x1="560" y1="460" x2="1040" y2="460"/>
        <line x1="630" y1="290" x2="970" y2="630"/>
        <line x1="970" y1="290" x2="630" y2="630"/>
      </g>
      <line x1="800" y1="460" x2="690" y2="820" stroke="#4B2A8F" stroke-width="10"/>
      <line x1="800" y1="460" x2="910" y2="820" stroke="#4B2A8F" stroke-width="10"/>
      <circle cx="800" cy="220" r="14" fill="#F3EEFF"/>
      <circle cx="1040" cy="460" r="14" fill="#D17BFF"/>
      <circle cx="560" cy="460" r="14" fill="#D17BFF"/>
      <circle cx="630" cy="290" r="12" fill="#B79CFF"/>
      <circle cx="970" cy="290" r="12" fill="#B79CFF"/>
      <circle cx="630" cy="630" r="12" fill="#B79CFF"/>
      <circle cx="970" cy="630" r="12" fill="#B79CFF"/>
    `,
    coaster: `
      <path d="M 100 680 Q 360 220 640 520 T 1150 300 T 1520 620" fill="none" stroke="#D17BFF" stroke-width="7"/>
      <path d="M 100 700 Q 360 240 640 540 T 1150 320 T 1520 640" fill="none" stroke="#7C4DFF" stroke-width="3" stroke-dasharray="14 10"/>
      <circle cx="780" cy="410" r="130" fill="none" stroke="#B79CFF" stroke-width="5" opacity="0.8"/>
      <circle cx="480" cy="360" r="9" fill="#F3EEFF"/>
      <circle cx="515" cy="378" r="8" fill="#D17BFF"/>
      <circle cx="545" cy="396" r="7" fill="#B79CFF"/>
    `,
    carousel: `
      <polygon points="800,210 530,360 1070,360" fill="url(#canopy)" stroke="#D17BFF" stroke-width="4"/>
      <rect x="550" y="360" width="500" height="22" rx="10" fill="#B79CFF" opacity="0.8"/>
      <rect x="520" y="640" width="560" height="36" rx="14" fill="#4B2A8F" stroke="#D17BFF" stroke-width="3"/>
      <line x1="620" y1="382" x2="620" y2="640" stroke="#DCCEFF" stroke-width="4"/>
      <line x1="740" y1="382" x2="740" y2="640" stroke="#D17BFF" stroke-width="4"/>
      <line x1="860" y1="382" x2="860" y2="640" stroke="#D17BFF" stroke-width="4"/>
      <line x1="980" y1="382" x2="980" y2="640" stroke="#DCCEFF" stroke-width="4"/>
      <ellipse cx="620" cy="520" rx="34" ry="18" fill="#B79CFF"/>
      <ellipse cx="740" cy="490" rx="34" ry="18" fill="#F3EEFF"/>
      <ellipse cx="860" cy="535" rx="34" ry="18" fill="#D17BFF"/>
      <ellipse cx="980" cy="500" rx="34" ry="18" fill="#B79CFF"/>
    `,
    boulevard: `
      <polygon points="800,450 220,900 1380,900" fill="url(#road)" opacity="0.85"/>
      <path d="M 460 720 A 340 340 0 0 1 1140 720" fill="none" stroke="#D17BFF" stroke-width="6"/>
      <path d="M 560 630 A 240 240 0 0 1 1040 630" fill="none" stroke="#7C4DFF" stroke-width="5"/>
      <path d="M 640 560 A 160 160 0 0 1 960 560" fill="none" stroke="#B79CFF" stroke-width="4"/>
      <rect x="330" y="380" width="140" height="260" rx="16" fill="#1A1033" stroke="#D17BFF" stroke-width="4"/>
      <rect x="1130" y="380" width="140" height="260" rx="16" fill="#1A1033" stroke="#B79CFF" stroke-width="4"/>
    `,
    fireworks: `
      <g stroke="#D17BFF" stroke-width="3" opacity="0.9">
        <circle cx="520" cy="310" r="6" fill="#F3EEFF"/>
        <circle cx="520" cy="310" r="95" fill="none" stroke-dasharray="4 18"/>
        <circle cx="520" cy="310" r="150" fill="none" stroke="#B79CFF" stroke-dasharray="3 24"/>
      </g>
      <g stroke="#F3EEFF" stroke-width="3" opacity="0.95">
        <circle cx="840" cy="240" r="8" fill="#F3EEFF"/>
        <circle cx="840" cy="240" r="120" fill="none" stroke="#D17BFF" stroke-dasharray="6 20"/>
        <circle cx="840" cy="240" r="190" fill="none" stroke="#7C4DFF" stroke-dasharray="4 26"/>
      </g>
      <g stroke="#B79CFF" stroke-width="3" opacity="0.85">
        <circle cx="1120" cy="340" r="6" fill="#F3EEFF"/>
        <circle cx="1120" cy="340" r="105" fill="none" stroke-dasharray="5 19"/>
      </g>
      <ellipse cx="800" cy="760" rx="520" ry="70" fill="url(#lake)" opacity="0.7"/>
    `,
    zoneA: `
      <circle cx="800" cy="420" r="190" fill="url(#orb)" opacity="0.7"/>
      <path d="M 380 650 Q 800 320 1220 650" fill="none" stroke="#D17BFF" stroke-width="5"/>
      <path d="M 460 700 Q 800 420 1140 700" fill="none" stroke="#B79CFF" stroke-width="3" stroke-dasharray="8 10"/>
      <circle cx="800" cy="420" r="14" fill="#F3EEFF"/>
    `,
    zoneB: `
      <rect x="420" y="260" width="760" height="380" rx="28" fill="none" stroke="#B79CFF" stroke-width="4" opacity="0.75"/>
      <circle cx="800" cy="450" r="120" fill="none" stroke="#D17BFF" stroke-width="5"/>
      <circle cx="800" cy="450" r="70" fill="none" stroke="#F3EEFF" stroke-width="2" stroke-dasharray="6 8"/>
      <ellipse cx="800" cy="740" rx="460" ry="55" fill="url(#lake)" opacity="0.65"/>
    `,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
    <defs>
      <radialGradient id="sky" cx="50%" cy="42%" r="70%">
        <stop offset="0%" stop-color="#4B2A8F"/>
        <stop offset="52%" stop-color="#1A1033"/>
        <stop offset="100%" stop-color="#1A1033"/>
      </radialGradient>
      <radialGradient id="orb" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#D17BFF" stop-opacity="0.75"/>
        <stop offset="55%" stop-color="#7C4DFF" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#1A1033" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="canopy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#D17BFF" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#4B2A8F" stop-opacity="0.85"/>
      </linearGradient>
      <linearGradient id="road" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stop-color="#7C4DFF" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#1A1033" stop-opacity="0.95"/>
      </linearGradient>
      <radialGradient id="lake" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#D17BFF" stop-opacity="0.5"/>
        <stop offset="70%" stop-color="#4B2A8F" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#1A1033" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#sky)"/>
    <circle cx="800" cy="430" r="390" fill="url(#orb)"/>
    <path d="M0 720 Q 360 610 760 690 T 1600 660 L 1600 900 L 0 900 Z" fill="#4B2A8F" opacity="0.32"/>
    <path d="M0 770 Q 480 680 960 750 T 1600 730 L 1600 900 L 0 900 Z" fill="#1A1033" opacity="0.92"/>
    <g fill="#F3EEFF" opacity="0.75">
      <circle cx="210" cy="160" r="2.5"/><circle cx="380" cy="110" r="3.5"/><circle cx="610" cy="140" r="2"/>
      <circle cx="980" cy="120" r="3"/><circle cx="1240" cy="180" r="2.5"/><circle cx="1410" cy="130" r="3.5"/>
      <circle cx="290" cy="280" r="2"/><circle cx="1310" cy="290" r="2.5"/>
    </g>
    ${scenes[variant] || scenes.ferris}
    <text x="800" y="845" text-anchor="middle" fill="#DCCEFF" opacity="0.45" font-family="Montserrat, sans-serif" font-size="18" letter-spacing="4">${titleText}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// NAVBAR CONTENT
// ============================================================================
export const NAVBAR_CONTENT = {
  logo: 'Taif Aura',
  links: [
    { id: 'home', label: 'الرئيسية', type: 'scroll' as const, target: 'top' },
    { id: 'about', label: 'عن الطائف أورا', type: 'scroll' as const, target: 'about' },
    { id: 'vision', label: 'رؤيتنا', type: 'scroll' as const, target: 'vision' },
    { id: 'districts', label: 'المناطق', type: 'scroll' as const, target: 'districts' },
    { id: 'wristband', label: 'السوار الذكي', type: 'scroll' as const, target: 'wristband' },
    { id: 'faq', label: 'الأسئلة الشائعة', type: 'scroll' as const, target: 'faq' },
    { id: 'investors', label: 'بوابة المستثمرين', type: 'route' as const, target: '#/investors', highlight: true },
  ],
  cta: {
    label: 'سجّل اهتمامك',
    target: '#/booking',
  },
};

// ============================================================================
// PART 1 — INTRO CAROUSEL (5 FULL-SCREEN SLIDES)
// Swap `imageUrl` below with your real attraction photography when ready.
// ============================================================================
export interface CarouselSlide {
  id: string;
  attractionType: 'ferris' | 'coaster' | 'carousel' | 'boulevard' | 'fireworks';
  attractionEnLabel: string;
  isBrandHero?: boolean;
  smallLabelEn?: string;
  smallLabelAr?: string;
  title: string;
  subtitle?: string;
  lead: string;
  ctaText?: string;
  ctaHref?: string;
  /** Replace this URL with a real photograph path (e.g., '/photos/slide-1.jpg') */
  imageUrl: string;
}

export const INTRO_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-1-hero',
    attractionType: 'ferris',
    attractionEnLabel: 'FERRIS WHEEL',
    isBrandHero: true,
    smallLabelEn: 'TAIF AURA',
    smallLabelAr: 'وجهة ترفيهية متكاملة — الطائف',
    title: 'الطائف أورا',
    subtitle: 'حيث تنبض الطبيعة بالحياة',
    lead: 'وجهة ترفيهية مستدامة تجمع بين الفن، الموسيقى، والرفاهية، لتعيد صياغة مفهوم الترفيه في بيئة غامرة مستوحاة من سحر الطائف.',
    ctaText: 'سجّل اهتمامك ←',
    ctaHref: '#/booking',
    // SWAP IMAGE HERE: Replace createLavenderSceneSvg(...) with your photo URL
    imageUrl: createLavenderSceneSvg('ferris', 'TAIF AURA — FERRIS WHEEL'),
  },
  {
    id: 'slide-2-stage',
    attractionType: 'coaster',
    attractionEnLabel: 'ROLLER COASTER',
    title: 'المسرح الرئيسي',
    lead: 'قلب الوجهة النابض بالبهجة، يقدم أرقى العروض الفنية والموسيقية الحية وسط أجواء ساحرة.',
    // SWAP IMAGE HERE:
    imageUrl: createLavenderSceneSvg('coaster', 'TAIF AURA — ROLLER COASTER'),
  },
  {
    id: 'slide-3-waterpark',
    attractionType: 'carousel',
    attractionEnLabel: 'CAROUSEL GARDEN',
    title: 'الحديقة المائية',
    lead: 'مغامرة مائية مرحة تناسب الجميع، تضم زحاليق عملاقة وممرًا للطوافات الدائري للاسترخاء والانتعاش.',
    // SWAP IMAGE HERE:
    imageUrl: createLavenderSceneSvg('carousel', 'TAIF AURA — CAROUSEL'),
  },
  {
    id: 'slide-4-cinema',
    attractionType: 'boulevard',
    attractionEnLabel: 'NEON BOULEVARD',
    title: 'سينما أورا',
    lead: 'متعة عائلية مميزة لمشاهدة الأفلام في الهواء الطلق تحت النجوم، تدمج بين الترفيه والجلسات المريحة الحاضنة.',
    // SWAP IMAGE HERE:
    imageUrl: createLavenderSceneSvg('boulevard', 'TAIF AURA — NEON BOULEVARD'),
  },
  {
    id: 'slide-5-lagoon',
    attractionType: 'fireworks',
    attractionEnLabel: 'FIREWORKS SHOW',
    title: 'البحيرة المخفية',
    lead: 'منطقة استجمام ساحرة مستوحاة من أجواء المنتجعات الشاطئية، تضم جلسات أرضية وخيامًا فاخرة مطلة على الماء لقضاء أوقات هادئة وتأمل مريح.',
    // SWAP IMAGE HERE:
    imageUrl: createLavenderSceneSvg('fireworks', 'TAIF AURA — FIREWORKS SHOW'),
  },
];

export const INTRO_SCROLL_CUE = 'انزل لتبدأ الرحلة';

// ============================================================================
// PART 2 — THE JOURNEY INTO THE CITY (CHAPTERS 1 TO 6)
// ============================================================================

export const CHAPTER_1_ABOUT = {
  id: 'about',
  chapterNumber: '01',
  enTag: 'CHAPTER 01 — THE GATE',
  label: 'عن الطائف أورا',
  heading: 'حيث تلتقي الطبيعة بالرفاهية',
  paragraph1:
    'وجهة ترفيهية مستدامة في الطائف تحوّل الطبيعة إلى تجربة حيّة، تجمع الموسيقى والترفيه والإقامة والاسترخاء والتسوق والتجارب التفاعلية في هوية بصرية واحدة مستوحاة من أجواء المدينة.',
  paragraph2:
    'ليست مهرجانًا موسميًا، بل مدينة ترفيهية بمناطق متنوعة: فعاليات فنية وحفلات كبرى، ومساحات للاسترخاء والإقامة والتجارب العائلية.',
  highlightTitle: 'لحظات تنبض بالحياة.',
  highlightText:
    'من الطبيعة إلى الفن والموسيقى والاحتفالات، تتحول كل لحظة في الطائف أورا إلى تجربة تُعاش.',
};

export const CHAPTER_2_VISION = {
  id: 'vision',
  chapterNumber: '02',
  enTag: 'CHAPTER 02 — NEON BOULEVARD',
  label: 'رؤيتنا',
  heading: 'وجهة تُبنى لتبقى',
  paragraph:
    'أن تكون الطائف أورا الوجهة الترفيهية الأولى في المنطقة، وأن تصبح جزءًا من صورة الطائف لا حدثًا عابرًا فيها.',
  pillars: [
    {
      number: '01',
      title: 'تجربة متكاملة',
      description: 'ترفيه وإقامة وتسوّق واسترخاء في وجهة واحدة، بانتقال سلس بين المناطق.',
    },
    {
      number: '02',
      title: 'استدامة',
      description: 'تطوير يحترم طبيعة الطائف ويوظّفها بدل أن يستبدلها.',
    },
    {
      number: '03',
      title: 'أثر للمدينة',
      description: 'وجهة تعمل على مدار السنة وتضيف إلى الحركة الاقتصادية والسياحية في الطائف.',
    },
  ],
};

export interface ZoneItem {
  id: string;
  indexNumber: string;
  chapterGroup: 3 | 4 | 5;
  title: string;
  description: string;
  /** Replace these two placeholder URLs with real zone gallery photos */
  galleryImages: [string, string];
}

export const ZONES_INTRO = {
  id: 'districts',
  heading: 'حيث تلتقي الحيوية بفخامة الاسترخاء',
  paragraph: 'وجهتكم المثالية للاستمتاع بأرقى تجارب الترفيه والاسترخاء في أجواء فاخرة',
  statNumber: 11,
  statLabel: 'منطقة',
  skipButtonLabel: 'تخطي',
  chaptersMeta: {
    3: {
      chapterNumber: '03',
      enTag: 'CHAPTER 03 — THE FERRIS WHEEL',
      setPieceTitle: 'المناطق ١ — ٤',
    },
    4: {
      chapterNumber: '04',
      enTag: 'CHAPTER 04 — THE CAROUSEL GARDEN',
      setPieceTitle: 'المناطق ٥ — ٨',
    },
    5: {
      chapterNumber: '05',
      enTag: 'CHAPTER 05 — THE ROLLER COASTER',
      setPieceTitle: 'المناطق ٩ — ١١',
    },
  },
};

export const ZONES_LIST: ZoneItem[] = [
  // Chapter 3 — THE FERRIS WHEEL (zones 1–4)
  {
    id: 'zone-1',
    indexNumber: '01',
    chapterGroup: 3,
    title: 'المسرح الرئيسي',
    description: 'قلب الوجهة النابض بالبهجة، يقدم أرقى العروض الفنية والموسيقية الحية وسط أجواء ساحرة.',
    galleryImages: [
      createLavenderSceneSvg('ferris', 'MAIN STAGE — VIEW 01'),
      createLavenderSceneSvg('zoneA', 'MAIN STAGE — VIEW 02'),
    ],
  },
  {
    id: 'zone-2',
    indexNumber: '02',
    chapterGroup: 3,
    title: 'منطقة المطاعم',
    description: 'ملتقى اجتماعي مميز بتصميم مفتوح، يجمع نخبة من المطاعم والكافيهات العالمية ليقدم تجارب طهي راقية تناسب جلسات العائلة والأصدقاء.',
    galleryImages: [
      createLavenderSceneSvg('boulevard', 'DINING DISTRICT — VIEW 01'),
      createLavenderSceneSvg('zoneB', 'DINING DISTRICT — VIEW 02'),
    ],
  },
  {
    id: 'zone-3',
    indexNumber: '03',
    chapterGroup: 3,
    title: 'متاجر أورا',
    description: 'تجربة تسوق ممتعة ومفتوحة تدمج بين الأنشطة التجارية والخدمات اليومية لراحة النزلاء والزوار.',
    galleryImages: [
      createLavenderSceneSvg('boulevard', 'AURA SHOPS — VIEW 01'),
      createLavenderSceneSvg('zoneA', 'AURA SHOPS — VIEW 02'),
    ],
  },
  {
    id: 'zone-4',
    indexNumber: '04',
    chapterGroup: 3,
    title: 'بار الانتعاش',
    description: 'محطتك السريعة لارتشاف المشروبات المبتكرة والباردة لاستعادة النشاط ومواصلة يومك الترفيهي.',
    galleryImages: [
      createLavenderSceneSvg('zoneA', 'REFRESHMENT BAR — VIEW 01'),
      createLavenderSceneSvg('zoneB', 'REFRESHMENT BAR — VIEW 02'),
    ],
  },

  // Chapter 4 — THE CAROUSEL GARDEN (zones 5–8)
  {
    id: 'zone-5',
    indexNumber: '05',
    chapterGroup: 4,
    title: 'أكواخ أورا',
    description: 'كبائن خشبية فاخرة تمنح النزلاء ملاذًا فندقيًا هادئًا للاسترخاء التام والنوم المريح في أحضان الطبيعة الجبلية.',
    galleryImages: [
      createLavenderSceneSvg('carousel', 'AURA CABINS — VIEW 01'),
      createLavenderSceneSvg('zoneB', 'AURA CABINS — VIEW 02'),
    ],
  },
  {
    id: 'zone-6',
    indexNumber: '06',
    chapterGroup: 4,
    title: 'خدمات ضيوف أورا',
    description: 'منطقة خدمات متكاملة وحصرية تقع ضمن منطقة السكن، توفر للنزلاء صالون التجميل للسيدات، صالون الحلاقة للرجال، وخدمات العناية بالملابس لضمان إقامة راقية ومريحة.',
    galleryImages: [
      createLavenderSceneSvg('zoneB', 'GUEST SERVICES — VIEW 01'),
      createLavenderSceneSvg('zoneA', 'GUEST SERVICES — VIEW 02'),
    ],
  },
  {
    id: 'zone-7',
    indexNumber: '07',
    chapterGroup: 4,
    title: 'لاونج كبار الشخصيات',
    description: 'مساحة فاخرة متميزة تمنحك أرقى مستويات الخصوصية والضيافة، مع إطلالة مباشرة للاستمتاع بالعروض الحية بجو من الاسترخاء والتميز.',
    galleryImages: [
      createLavenderSceneSvg('fireworks', 'VIP LOUNGE — VIEW 01'),
      createLavenderSceneSvg('zoneA', 'VIP LOUNGE — VIEW 02'),
    ],
  },
  {
    id: 'zone-8',
    indexNumber: '08',
    chapterGroup: 4,
    title: 'البحيرة المخفية',
    description: 'منطقة استجمام ساحرة مستوحاة من أجواء المنتجعات الشاطئية، تضم جلسات أرضية وخيامًا فاخرة مطلة على الماء لقضاء أوقات هادئة وتأمل مريح.',
    galleryImages: [
      createLavenderSceneSvg('fireworks', 'HIDDEN LAGOON — VIEW 01'),
      createLavenderSceneSvg('carousel', 'HIDDEN LAGOON — VIEW 02'),
    ],
  },

  // Chapter 5 — THE ROLLER COASTER (zones 9–11)
  {
    id: 'zone-9',
    indexNumber: '09',
    chapterGroup: 5,
    title: 'سينما أورا',
    description: 'متعة عائلية مميزة لمشاهدة الأفلام في الهواء الطلق تحت النجوم، تدمج بين الترفيه والجلسات المريحة الحاضنة.',
    galleryImages: [
      createLavenderSceneSvg('boulevard', 'AURA CINEMA — VIEW 01'),
      createLavenderSceneSvg('zoneB', 'AURA CINEMA — VIEW 02'),
    ],
  },
  {
    id: 'zone-10',
    indexNumber: '10',
    chapterGroup: 5,
    title: 'ساحة الألعاب',
    description: 'حماس رياضي وتفاعلي يجمع العائلة في ملاعب بادل، تنس، بولينج، بلياردو، وألعاب رقمية، بالإضافة لمنطقة آمنة وممتعة للأطفال.',
    galleryImages: [
      createLavenderSceneSvg('coaster', 'ARCADE & SPORTS ARENA — VIEW 01'),
      createLavenderSceneSvg('zoneA', 'ARCADE & SPORTS ARENA — VIEW 02'),
    ],
  },
  {
    id: 'zone-11',
    indexNumber: '11',
    chapterGroup: 5,
    title: 'الحديقة المائية',
    description: 'مغامرة مائية مرحة تناسب الجميع، تضم زحاليق عملاقة وممرًا للطوافات الدائري للاسترخاء والانتعاش.',
    galleryImages: [
      createLavenderSceneSvg('coaster', 'WATER PARK — VIEW 01'),
      createLavenderSceneSvg('zoneB', 'WATER PARK — VIEW 02'),
    ],
  },
];

// ============================================================================
// CHAPTER 6 — THE WRISTBAND PORTAL
// ============================================================================
export const CHAPTER_6_WRISTBAND = {
  id: 'wristband',
  chapterNumber: '06',
  enTag: 'CHAPTER 06 — SMART WRISTBAND',
  heading: 'سوار أورا الذكي',
  subheading: 'رفاهية التحكم وسهولة التجربة',
  features: [
    {
      number: '01',
      title: 'تقنية NFC/RFID',
      description: 'بوابتك السريعة للتنقل بين مرافق الترفيه والاسترخاء بلمسة واحدة.',
    },
    {
      number: '02',
      title: 'محفظة رقمية آمنة',
      description: 'اشحن رصيدك مسبقاً لتقضي أوقاتك في الاستجمام والتسوق براحة بال تامة وبدون تعقيدات.',
    },
    {
      number: '03',
      title: 'راحة مطلقة',
      description: 'تصميم عصري مريح مخصص ليمنحك وصولاً انسيابيًا لكافة الأنشطة والخدمات داخل المدينة.',
    },
  ],
  finalTitle: 'بين معصمك لمسة واحدة تفصلك عن عوالم الاسترخاء والتسوق',
  finalBody:
    'مع سوار "أورا" الذكي، تحكّم ببوابتك الرقمية واستمتع بتجربة دفع لا تلامسية فائقة الأمان لتعيش متعة الاستجمام والحرية المطلقة دون عناء المقابض والنقود.',
};

// ============================================================================
// PART 3 — ENDING (FAQ, CONTACT / GRAND FINALE, FOOTER)
// ============================================================================
export const FAQ_CONTENT = {
  id: 'faq',
  chapterNumber: '07',
  enTag: 'CHAPTER 07 — FAQ',
  label: 'الأسئلة الشائعة',
  heading: 'ما قد يهمّك معرفته',
  items: [
    {
      question: 'متى يفتح المشروع؟',
      answer: 'الافتتاح قريبًا. سجّل اهتمامك ليصلك الإعلان أولًا بموعده الرسمي.',
    },
    {
      question: 'كيف يتم الحجز؟',
      answer:
        'الدخول والتجارب داخل الطائف أورا تتم عبر السوار الذكي. تشتري السوار مرة واحدة، ثم تشحنه برصيد تستخدمه في كل شيء داخل الوجهة.',
    },
    {
      question: 'ما قيمة باقات الشحن؟',
      answer:
        'الباقات المتاحة: 100 و300 و500 و1000 ريال. باقة 1000 ريال يصل رصيدها إلى 1500 ريال.',
    },
    {
      question: 'أين تقع الطائف أورا؟',
      answer: 'في مدينة الطائف. تفاصيل الموقع والوصول تُعلن مع الافتتاح.',
    },
  ],
};

export const CONTACT_CONTENT = {
  id: 'contact',
  chapterNumber: '08',
  enTag: 'CHAPTER 08 — GRAND FINALE',
  heading: 'كن جزءًا من قصة الطائف أورا',
  paragraph:
    'سواء كنت تبحث عن عطلتك العائلية القادمة المليئة بالترفيه والاسترخاء، أو مستثمرًا يتطلع إلى صناعة وجهة المستقبل، يسعدنا أن تبدأ رحلتك معنا اليوم.',
  fields: {
    fullName: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'رقم الجوال',
    interestType: 'نوع الاهتمام',
    options: ['زائر', 'مستثمر'],
  },
  submitText: 'انضم إلينا الآن',
  successMessage: 'وصلتنا بياناتك، وسنتواصل معك قريبًا.',
};

// ============================================================================
// FOOTER CONTENT (EDIT CONTACT & SOCIAL LINKS HERE)
// ============================================================================
export const FOOTER_CONTENT = {
  brandName: 'Taif Aura',
  brandDescription:
    'وجهة ترفيهية متكاملة تجمع بين متعة الأنشطة وسكينة الاستجمام في الطائف.',
  links: [
    { label: 'المناطق', target: 'districts', type: 'scroll' as const },
    { label: 'السوار الذكي', target: 'wristband', type: 'scroll' as const },
    { label: 'الأسئلة الشائعة', target: 'faq', type: 'scroll' as const },
    { label: 'بوابة المستثمرين', target: '#/investors', type: 'route' as const },
    { label: 'سياسة الخصوصية', target: 'privacy', type: 'modal' as const },
  ],
  // EDIT CONTACT PLACEHOLDERS HERE:
  contact: {
    email: 'info@taifaura.sa',
    phone: '+966 00 000 0000',
    location: 'الطائف، المملكة العربية السعودية',
  },
  // EDIT SOCIAL LINKS HERE:
  socials: [
    { name: 'Instagram', url: '#instagram' },
    { name: 'X', url: '#x' },
    { name: 'LinkedIn', url: '#linkedin' },
    { name: 'TikTok', url: '#tiktok' },
  ],
  copyright: 'جميع الحقوق محفوظة لـ Taif Aura © 2026',
  rideAgainEn: 'Ride again',
  rideAgainAr: 'ابدأ الرحلة من جديد',
};

// ============================================================================
// SEPARATE PAGE: BOOKING (#/booking)
// ============================================================================
export const BOOKING_PAGE_CONTENT = {
  backLink: '→ الرئيسية',
  labelEn: 'BOOKING',
  heading: 'الحجز يفتح قريباً',
  paragraph:
    'وجهة الطائف أورا لم تنطلق بعد. سجّل بياناتك الآن وكن أول من يعرف عند فتح الحجوزات فعلياً.',
  fields: {
    fullName: 'الاسم الكامل',
    phone: 'رقم الجوال',
    email: 'البريد الإلكتروني',
  },
  submitButton: 'سجّل اهتمامك',
  successHeading: 'وصلتنا بياناتك',
  successText: 'شكراً لك، راح نتواصل معك فور ما تفتح الحجوزات في الطائف أورا.',
};

// ============================================================================
// SEPARATE PAGE: INVESTORS (#/investors)
// ============================================================================
export const INVESTORS_PAGE_CONTENT = {
  backLink: '← العودة للموقع الرئيسي',
  hero: {
    labelEn: 'INVESTOR RELATIONS',
    headingPrefix: 'مركز فرص ',
    headingHighlight: 'الاستثمار والنمو',
    paragraph:
      'مرحباً بكم في المنصة الاستثمارية لـ Taif Aura. نضع بين أيديكم المخططات والملفات المالية لفرصة استثمارية تجمع بين عوائد قطاع الترفيه واستدامة قطاع الضيافة والاستجمام.',
    primaryAction: 'تحميل الحقيبة الاستثمارية الكاملة',
    secondaryAction: 'تصفح مكتبة الملفات',
  },
  growthPillars: {
    labelEn: 'GROWTH PILLARS',
    heading: 'ركائز النمو والعوائد',
    items: [
      {
        number: '01',
        title: 'مواكبة السياحة الوطنية',
        description:
          'تلبية مباشرة لمستهدفات الرؤية في رفع جودة الحياة وجذب السياحة الداخلية والعالمية.',
      },
      {
        number: '02',
        title: 'تشغيل دائم ومستدام',
        description:
          'التنوع الفريد بين الفعاليات الحية وأكواخ الاسترخاء والحدائق المائية يضمن تشغيلاً مربحاً على مدار الفصول الأربعة.',
      },
      {
        number: '03',
        title: 'استثمار عقاري نوعي',
        description:
          'استغلال مثالي لأراضي الطائف المتميزة وتحويلها إلى أصول سياحية ذات قيمة سوقية متصاعدة.',
      },
    ],
  },
  documentLibrary: {
    labelEn: 'DOCUMENT LIBRARY',
    heading: 'مكتبة الملفات والتقارير الاستثمارية',
    columns: {
      name: 'اسم الوثيقة',
      description: 'الوصف الشامل',
      action: 'الإجراء',
    },
    documents: [
      {
        id: 'pitch-deck',
        titleAr: 'الحقيبة الاستثمارية',
        titleEn: 'INVESTOR PITCH DECK',
        description: 'العرض التقديمي الشامل للمشروع، الرؤية، والمخططات الأولية للوجهة.',
        locked: false,
        actionLabel: 'تحميل PDF',
      },
      {
        id: 'master-plan',
        titleAr: 'كتيب المخطط العام',
        titleEn: 'MASTER PLAN BROCHURE',
        description: 'تفاصيل توزيع مناطق الترفيه، الأكواخ الفندقية، والخدمات المرافقة.',
        locked: false,
        actionLabel: 'تحميل PDF',
      },
      {
        id: 'lifestyle-report',
        titleAr: 'ملف تطوير جودة الحياة',
        titleEn: 'LIFESTYLE & LEISURE REPORT',
        description: 'استراتيجية دمج الأنشطة العائلية وملاذات الاسترخاء لضمان جذب الزوار.',
        locked: false,
        actionLabel: 'تحميل PDF',
      },
      {
        id: 'feasibility-study',
        titleAr: 'دراسة الجدوى المبدئية',
        titleEn: 'FEASIBILITY STUDY',
        description: 'الملخص التنفيذي للمؤشرات المالية وعوائد الاستثمار المتوقعة ومعدلات التشغيل.',
        locked: true,
        tag: 'وصول خاص',
        actionLabel: 'طلب وصول',
      },
    ],
    modal: {
      heading: 'وصول خاص لدراسة الجدوى',
      text: 'حرصاً على خصوصية المؤشرات المالية، نرجو تزويدنا ببيانات التواصل وسيصلكم رابط الملف مباشرة.',
      fields: {
        fullName: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        phone: 'رقم الجوال',
        company: 'اسم المنشأة',
      },
      submitButton: 'إرسال طلب الوصول',
      closeButton: 'إغلاق',
      successHeading: 'تم استلام طلبكم',
      successText: 'سيصلكم رابط الملف عبر البريد الإلكتروني قريباً',
    },
  },
  partnershipForm: {
    labelEn: 'PARTNERSHIP REQUEST',
    heading: 'كن جزءاً من مستقبل أورا الاستثماري',
    paragraph:
      'الفرص الكبرى تبدأ بنقاش؛ دعنا نتشارك الرؤية والأرقام لنصنع معاً وجهة استثمارية مستدامة تحقق تطلعاتكم وتواكب رؤية المملكة 2030.',
    fields: {
      entityName: 'الاسم / اسم المنشأة',
      businessEmail: 'البريد الإلكتروني التجاري',
      phone: 'رقم التواصل',
      investmentSize: 'حجم الاستثمار المستهدف',
      investmentOptions: [
        'أقل من 5 ملايين ريال',
        'من 5 إلى 20 مليون ريال',
        'من 20 إلى 50 مليون ريال',
        'أكثر من 50 مليون ريال',
      ],
      message: 'رسالة إضافية',
    },
    submitButton: 'تقديم طلب الشراكة الاستثمارية',
    successHeading: 'وصلنا طلبكم',
    successText: 'سيتواصل معكم فريق علاقات المستثمرين مع الشكر',
  },
};
