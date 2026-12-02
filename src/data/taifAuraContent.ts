import { zoneImage } from './zoneImages';

/**
 * ============================================================================
 * TAIF AURA (الطائف أورا) — CENTRALIZED CONTENT & CONFIGURATION FILE
 * ============================================================================
 * HOW TO EDIT THIS FILE:
 * 1. COLORS: Edit `PALETTE` below (and matching CSS variables in `src/index.css`).
 * 2. IMAGES: Zone photos live in `src/assets/zones/` and are wired through
 *    `zoneImage()` in `src/data/zoneImages.ts`.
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
// PART 1 — INTRO "LIGHT REVEAL" (dark screen, cursor spotlight reveals zones)
// ============================================================================
export const INTRO_REVEAL = {
  smallLabelAr: 'وجهة ترفيهية متكاملة — الطائف',
  title: 'الطائف أورا',
  subtitle: 'حيث تنبض الطبيعة بالحياة',
  lead: 'وجهة ترفيهية مستدامة تجمع بين الفن، الموسيقى، والرفاهية، لتعيد صياغة مفهوم الترفيه في بيئة غامرة مستوحاة من سحر الطائف.',
  hint: 'حرّك الضوء لتكتشف',
  ctaText: 'سجّل اهتمامك ←',
  ctaHref: '#/booking',
};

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
  enTag: 'CHAPTER 02 — THE VISION',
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
  /** Cover shot, shown in the light-reveal preview when hovering the zone name */
  coverImage: string;
  /** Two gallery shots shown in the zone modal */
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
      enTag: 'CHAPTER 03 — THE HEART',
      setPieceTitle: 'المناطق ١ — ٤',
      groupTitle: 'قلب الوجهة',
    },
    4: {
      chapterNumber: '04',
      enTag: 'CHAPTER 04 — THE RETREAT',
      setPieceTitle: 'المناطق ٥ — ٨',
      groupTitle: 'الملاذ',
    },
    5: {
      chapterNumber: '05',
      enTag: 'CHAPTER 05 — THE PLAYGROUND',
      setPieceTitle: 'المناطق ٩ — ١١',
      groupTitle: 'ساحة المرح',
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
    coverImage: zoneImage('main-stage', 1),
    galleryImages: [zoneImage('main-stage', 2), zoneImage('main-stage', 3)],
  },
  {
    id: 'zone-2',
    indexNumber: '02',
    chapterGroup: 3,
    title: 'منطقة المطاعم',
    description: 'ملتقى اجتماعي مميز بتصميم مفتوح، يجمع نخبة من المطاعم والكافيهات العالمية ليقدم تجارب طهي راقية تناسب جلسات العائلة والأصدقاء.',
    coverImage: zoneImage('fnb-district', 1),
    galleryImages: [zoneImage('fnb-district', 2), zoneImage('fnb-district', 3)],
  },
  {
    id: 'zone-3',
    indexNumber: '03',
    chapterGroup: 3,
    title: 'متاجر أورا',
    description: 'تجربة تسوق ممتعة ومفتوحة تدمج بين الأنشطة التجارية والخدمات اليومية لراحة النزلاء والزوار.',
    coverImage: zoneImage('aura-shops', 1),
    galleryImages: [zoneImage('aura-shops', 2), zoneImage('aura-shops', 3)],
  },
  {
    id: 'zone-4',
    indexNumber: '04',
    chapterGroup: 3,
    title: 'بار الانتعاش',
    description: 'محطتك السريعة لارتشاف المشروبات المبتكرة والباردة لاستعادة النشاط ومواصلة يومك الترفيهي.',
    coverImage: zoneImage('refresh-bar', 1),
    galleryImages: [zoneImage('refresh-bar', 2), zoneImage('refresh-bar', 3)],
  },

  // Chapter 4 — THE CAROUSEL GARDEN (zones 5–8)
  {
    id: 'zone-5',
    indexNumber: '05',
    chapterGroup: 4,
    title: 'أكواخ أورا',
    description: 'كبائن خشبية فاخرة تمنح النزلاء ملاذًا فندقيًا هادئًا للاسترخاء التام والنوم المريح في أحضان الطبيعة الجبلية.',
    coverImage: zoneImage('aura-lodges', 1),
    galleryImages: [zoneImage('aura-lodges', 2), zoneImage('aura-lodges', 3)],
  },
  {
    id: 'zone-6',
    indexNumber: '06',
    chapterGroup: 4,
    title: 'خدمات ضيوف أورا',
    description: 'منطقة خدمات متكاملة وحصرية تقع ضمن منطقة السكن، توفر للنزلاء صالون التجميل للسيدات، صالون الحلاقة للرجال، وخدمات العناية بالملابس لضمان إقامة راقية ومريحة.',
    coverImage: zoneImage('guest-services', 1),
    galleryImages: [zoneImage('guest-services', 2), zoneImage('guest-services', 3)],
  },
  {
    id: 'zone-7',
    indexNumber: '07',
    chapterGroup: 4,
    title: 'لاونج كبار الشخصيات',
    description: 'مساحة فاخرة متميزة تمنحك أرقى مستويات الخصوصية والضيافة، مع إطلالة مباشرة للاستمتاع بالعروض الحية بجو من الاسترخاء والتميز.',
    coverImage: zoneImage('vip-lounge', 1),
    galleryImages: [zoneImage('vip-lounge', 2), zoneImage('vip-lounge', 3)],
  },
  {
    id: 'zone-8',
    indexNumber: '08',
    chapterGroup: 4,
    title: 'البحيرة المخفية',
    description: 'منطقة استجمام ساحرة مستوحاة من أجواء المنتجعات الشاطئية، تضم جلسات أرضية وخيامًا فاخرة مطلة على الماء لقضاء أوقات هادئة وتأمل مريح.',
    coverImage: zoneImage('hidden-lake', 1),
    galleryImages: [zoneImage('hidden-lake', 2), zoneImage('hidden-lake', 3)],
  },

  // Chapter 5 — THE ROLLER COASTER (zones 9–11)
  {
    id: 'zone-9',
    indexNumber: '09',
    chapterGroup: 5,
    title: 'سينما أورا',
    description: 'متعة عائلية مميزة لمشاهدة الأفلام في الهواء الطلق تحت النجوم، تدمج بين الترفيه والجلسات المريحة الحاضنة.',
    coverImage: zoneImage('cinema-zone', 1),
    galleryImages: [zoneImage('cinema-zone', 2), zoneImage('cinema-zone', 3)],
  },
  {
    id: 'zone-10',
    indexNumber: '10',
    chapterGroup: 5,
    title: 'ساحة الألعاب',
    description: 'حماس رياضي وتفاعلي يجمع العائلة في ملاعب بادل، تنس، بولينج، بلياردو، وألعاب رقمية، بالإضافة لمنطقة آمنة وممتعة للأطفال.',
    coverImage: zoneImage('aura-yard', 1),
    galleryImages: [zoneImage('aura-yard', 2), zoneImage('aura-yard', 3)],
  },
  {
    id: 'zone-11',
    indexNumber: '11',
    chapterGroup: 5,
    title: 'الحديقة المائية',
    description: 'مغامرة مائية مرحة تناسب الجميع، تضم زحاليق عملاقة وممرًا للطوافات الدائري للاسترخاء والانتعاش.',
    coverImage: zoneImage('water-park', 1),
    galleryImages: [zoneImage('water-park', 2), zoneImage('water-park', 3)],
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
