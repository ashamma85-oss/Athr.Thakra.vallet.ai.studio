import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Send,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Shuffle,
  Heart,
  Calendar,
  Clock,
  Coffee,
  Camera,
  Sparkles,
  Award,
  Download,
  RotateCcw,
  MessageSquare,
} from 'lucide-react';
import { WashiTape } from './WashiTape';

interface ContactUsPageProps {
  isArabic: boolean;
  onBackHome: () => void;
  onOpenFeatures: () => void;
  onOpenFaq: () => void;
}

type TopicId = 'album' | 'digitize' | 'video' | 'feedback' | 'partnership';
type PostcardTheme = 'desert' | 'sadu' | 'sepia';
type StampId = 'fort' | 'palm' | 'coffee' | 'dhow';
type HubId = 'abudhabi' | 'dubai' | 'alain' | 'sharjah';

interface GuestbookEntry {
  id: string;
  name: string;
  city: string;
  message: string;
  mood: 'coffee' | 'heart' | 'camera';
  likes: number;
  likedByMe?: boolean;
  rotation: number;
  dateLabel: string;
}

const MEMORY_SPARKS = [
  {
    en: 'What scent or dish from your grandmother’s kitchen immediately takes you back to childhood?',
    ar: 'ما هي الرائحة أو الأكلة من مطبخ جدتك التي تعيدك فوراً إلى ذكريات الطفولة؟',
    tagEn: 'Kitchen & Aroma',
    tagAr: 'دفء البيت',
  },
  {
    en: 'Which Eid morning tradition made your whole family laugh together?',
    ar: 'ما هو تقليد صباح العيد الذي كان يجمع العائلة كلها على الضحك والفرح؟',
    tagEn: 'Eid Traditions',
    tagAr: 'تقاليد العيد',
  },
  {
    en: 'If you could record one story in your grandfather’s voice forever, which story would it be?',
    ar: 'لو استطعت حفظ حكاية واحدة بصوت جدك للأبد، فأي قصة ستختار؟',
    tagEn: 'Oral Heritage',
    tagAr: 'حكايات الأجداد',
  },
  {
    en: 'Where was your family’s favorite winter desert gathering or beach picnic?',
    ar: 'أين كان المكان المفضل لعائلتك في رحلات البر الشتوية أو نزهات البحر؟',
    tagEn: 'Family Trips',
    tagAr: 'رحلات العائلة',
  },
  {
    en: 'What is the oldest photograph your family still owns, and who is standing in it?',
    ar: 'ما هي أقدم صورة لا تزال عائلتك تحتفظ بها، ومن يظهر فيها؟',
    tagEn: 'First Photo',
    tagAr: 'أقدم صورة',
  },
  {
    en: 'Which proverb or piece of advice from your parents do you still repeat today?',
    ar: 'ما هو المثل الشعبي أو النصيحة من والديك التي لا تزال ترددها حتى اليوم؟',
    tagEn: 'Family Wisdom',
    tagAr: 'حكمة الكبار',
  },
];

const QUIZ_QUESTIONS = [
  {
    qEn: 'Where are most of your family’s oldest photos right now?',
    qAr: 'أين توجد معظم صور عائلتكم القديمة حالياً؟',
    options: [
      { labelEn: 'In boxes & old paper albums', labelAr: 'في صناديق وألبومات ورقية قديمة', score: 1 },
      { labelEn: 'Scattered across family WhatsApp chats', labelAr: 'متفرقة في محادثات الواتساب والهواتف', score: 2 },
      { labelEn: 'Mostly scanned & organized in folders', labelAr: 'ممسوحة ضوئياً ومنظمة في مجلدات', score: 3 },
    ],
  },
  {
    qEn: 'Have you recorded your parents’ or grandparents’ voices telling family stories?',
    qAr: 'هل قمتم بتسجيل أصوات الوالدين أو الأجداد وهم يروون حكايات العائلة؟',
    options: [
      { labelEn: 'Not yet, we keep meaning to!', labelAr: 'ليس بعد، لكننا نخطط لذلك قريباً', score: 1 },
      { labelEn: 'A few short video clips on Eid', labelAr: 'بعض المقاطع القصيرة في الأعياد والمناسبات', score: 2 },
      { labelEn: 'Yes, several treasured recordings', labelAr: 'نعم، لدينا تسجيلات غالية وموثقة', score: 3 },
    ],
  },
  {
    qEn: 'How easily can younger cousins explore your family’s history today?',
    qAr: 'ما مدى سهولة اطلاع الأبناء والأحفاد على تاريخ العائلة اليوم؟',
    options: [
      { labelEn: 'They rarely see old family photos', labelAr: 'نادراً ما يشاهدون الصور القديمة', score: 1 },
      { labelEn: 'Only during big holiday gatherings', labelAr: 'فقط خلال تجمعات الأعياد والمناسبات الكبيرة', score: 2 },
      { labelEn: 'We actively share albums & stories together', labelAr: 'نشارك الألبومات والحكايات باستمرار معاً', score: 3 },
    ],
  },
];

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  isArabic,
  onBackHome,
  onOpenFeatures,
  onOpenFaq,
}) => {
  // --- 1. Interactive Postcard Composer State ---
  const [topic, setTopic] = useState<TopicId>('album');
  const [theme, setTheme] = useState<PostcardTheme>('desert');
  const [stamp, setStamp] = useState<StampId>('fort');
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [messageText, setMessageText] = useState('');
  const [alsoSignGuestbook, setAlsoSignGuestbook] = useState(true);
  const [isSent, setIsSent] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');

  // --- 2. Interactive Memory Spark Deck State ---
  const [sparkIndex, setSparkIndex] = useState(0);
  const [sparkCopied, setSparkCopied] = useState(false);

  // --- 3. Interactive Archivist Mini-Quiz State ---
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // --- 4. Interactive Emirate Studio Hub & Quick Callback Slot ---
  const [activeHub, setActiveHub] = useState<HubId>('abudhabi');
  const [selectedSlot, setSelectedSlot] = useState('Thu · 5:00 PM');
  const [slotBooked, setSlotBooked] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  // --- 5. Interactive Majlis Guestbook State ---
  const [guestEntries, setGuestEntries] = useState<GuestbookEntry[]>([
    {
      id: 'gb-1',
      name: isArabic ? 'أم خليفة المهيري' : 'Um Khalifa Al Muhairi',
      city: isArabic ? 'العين' : 'Al Ain',
      message: isArabic
        ? 'رقمنّا صور الوالد من السبعينيات وفرح بها الأحفاد كثيراً. شكراً لفريق أثر ذكرى!'
        : 'We digitized our father’s 1970s Al Ain oasis prints and the grandchildren couldn’t stop smiling!',
      mood: 'heart',
      likes: 14,
      rotation: -2,
      dateLabel: isArabic ? 'منذ يومين' : '2 days ago',
    },
    {
      id: 'gb-2',
      name: isArabic ? 'راشد الشامسي' : 'Rashid Al Shamsi',
      city: isArabic ? 'أبوظبي' : 'Abu Dhabi',
      message: isArabic
        ? 'أجمل فكرة أن تبقى حكايات المجلس وصوت الجدة محفوظة في مساحة خاصة بعيداً عن الإعلانات.'
        : 'Keeping grandmother’s Majlis stories and voice notes in a private, ad-free vault means everything to us.',
      mood: 'coffee',
      likes: 19,
      rotation: 1.5,
      dateLabel: isArabic ? 'منذ ٤ أيام' : '4 days ago',
    },
    {
      id: 'gb-3',
      name: isArabic ? 'ميثاء القبيسي' : 'Maitha Al Qubaisi',
      city: isArabic ? 'دبي' : 'Dubai',
      message: isArabic
        ? 'صمّمنا جدار ذكريات خاصاً برحلات البحر والعيد، والجميع يشارك صوره بكل حماس.'
        : 'Our family built a Jumeirah beach & Eid Memory Wall—even our cousins abroad are adding stories!',
      mood: 'camera',
      likes: 11,
      rotation: -1.2,
      dateLabel: isArabic ? 'الأسبوع الماضي' : 'Last week',
    },
  ]);
  const [gbName, setGbName] = useState('');
  const [gbCity, setGbCity] = useState(isArabic ? 'أبوظبي' : 'Abu Dhabi');
  const [gbMood, setGbMood] = useState<'coffee' | 'heart' | 'camera'>('coffee');
  const [gbNote, setGbNote] = useState('');

  const topics: Array<{
    id: TopicId;
    labelEn: string;
    labelAr: string;
    promptEn: string;
    promptAr: string;
    consultantEn: string;
    consultantAr: string;
  }> = [
    {
      id: 'album',
      labelEn: 'Digital Album',
      labelAr: 'ألبوم رقمي',
      promptEn: 'Tell us about the family chapter or printed heirloom album you want to preserve...',
      promptAr: 'حدثنا عن الألبوم العائلي أو المناسبة التي ترغب في حفظها وتنسيقها...',
      consultantEn: 'Noora · Album Curator',
      consultantAr: 'نورة · منسّقة الألبومات',
    },
    {
      id: 'digitize',
      labelEn: 'Restore Old Photos',
      labelAr: 'ترميم الصور القديمة',
      promptEn: 'Describe your vintage prints, sepia portraits, or handwritten letters...',
      promptAr: 'صف لنا الصور الورقية القديمة أو الرسائل المخطوطة التي ترغب في رقمنتها...',
      consultantEn: 'Hamdan · Archival Specialist',
      consultantAr: 'حمدان · أخصائي الأرشفة',
    },
    {
      id: 'video',
      labelEn: 'Family Videos',
      labelAr: 'أفلام العائلة',
      promptEn: 'Ask about uploading home videos, VHS transfers, or grandparents’ oral histories...',
      promptAr: 'استفسر عن رفع الفيديوهات العائلية أو تحويل الأشرطة القديمة وتوثيق الأصوات...',
      consultantEn: 'Salma · Oral History Lead',
      consultantAr: 'سلمى · توثيق الحكايات',
    },
    {
      id: 'feedback',
      labelEn: 'Ideas & Wishes',
      labelAr: 'أفكار ومقترحات',
      promptEn: 'Share a feature idea or a warm note for the Athr Thakra team...',
      promptAr: 'شاركنا فكرة جديدة أو كلمة لطيفة لفريق أثر ذكرى...',
      consultantEn: 'Athr Thakra Studio',
      consultantAr: 'فريق أثر ذكرى',
    },
    {
      id: 'partnership',
      labelEn: 'Cultural Events',
      labelAr: 'فعاليات وشراكات',
      promptEn: 'Planning a heritage exhibition, school workshop, or community Majlis event?',
      promptAr: 'هل تخطط لمعرض تراثي أو ورشة مجتمعية أو فعالية عائلية خاصة؟',
      consultantEn: 'Khalid · Heritage Partnerships',
      consultantAr: 'خالد · الشراكات الثقافية',
    },
  ];

  const activeTopic = topics.find((t) => t.id === topic) || topics[0];

  const hubs: Record<
    HubId,
    {
      nameEn: string;
      nameAr: string;
      districtEn: string;
      districtAr: string;
      hoursEn: string;
      hoursAr: string;
      specialtyEn: string;
      specialtyAr: string;
      phone: string;
      email: string;
    }
  > = {
    abudhabi: {
      nameEn: 'Abu Dhabi',
      nameAr: 'أبوظبي',
      districtEn: 'Al Hosn Cultural Quarter · Corniche',
      districtAr: 'المنطقة الثقافية بقصر الحصن · الكورنيش',
      hoursEn: 'Sun – Thu · 9:00 AM – 7:00 PM',
      hoursAr: 'الأحد – الخميس · ٩ صباحاً – ٧ مساءً',
      specialtyEn: 'Heirloom album binding & private family vault consultations',
      specialtyAr: 'تجليد الألبومات التراثية واستشارات الخزنة العائلية الخاصة',
      phone: '+971 2 555 0194',
      email: 'heritage@athr.ae',
    },
    dubai: {
      nameEn: 'Dubai',
      nameAr: 'دبي',
      districtEn: 'Al Shindagha Heritage District · Creek',
      districtAr: 'حي الشندغة التراثي · خور دبي',
      hoursEn: 'Mon – Sat · 10:00 AM – 8:00 PM',
      hoursAr: 'الإثنين – السبت · ١٠ صباحاً – ٨ مساءً',
      specialtyEn: 'VHS & reel-to-reel digitization + Memory Wall workshops',
      specialtyAr: 'رقمنة أشرطة الفيديو القديمة وورش تصميم جدار الذكريات',
      phone: '+971 4 555 0288',
      email: 'dubai@athr.ae',
    },
    alain: {
      nameEn: 'Al Ain',
      nameAr: 'العين',
      districtEn: 'Near Al Jahili Oasis & Fort',
      districtAr: 'قرب واحة وقلعة الجاهلي',
      hoursEn: 'Sun – Thu · 9:00 AM – 6:00 PM',
      hoursAr: 'الأحد – الخميس · ٩ صباحاً – ٦ مساءً',
      specialtyEn: 'Oral history recording sessions with grandparents',
      specialtyAr: 'جلسات تسجيل الحكايات الشفهية مع الأجداد والآباء',
      phone: '+971 3 555 0142',
      email: 'alain@athr.ae',
    },
    sharjah: {
      nameEn: 'Sharjah',
      nameAr: 'الشارقة',
      districtEn: 'Heart of Sharjah · Heritage Souq',
      districtAr: 'قلب الشارقة · السوق التراثي',
      hoursEn: 'Sun – Thu · 10:00 AM – 7:00 PM',
      hoursAr: 'الأحد – الخميس · ١٠ صباحاً – ٧ مساءً',
      specialtyEn: 'Fragile print scanning, Arabic calligraphy & letter restoration',
      specialtyAr: 'مسح الصور الورقية النادرة وترميم المخطوطات والرسائل العربية',
      phone: '+971 6 555 0175',
      email: 'sharjah@athr.ae',
    },
  };

  const currentHub = hubs[activeHub];

  const timeSlots = isArabic
    ? ['اليوم · ٤:٠٠ م', 'غداً · ١١:٠٠ ص', 'الخميس · ٥:٠٠ م', 'السبت · ٢:٣٠ م']
    : ['Today · 4:00 PM', 'Tomorrow · 11:00 AM', 'Thu · 5:00 PM', 'Sat · 2:30 PM'];

  const handleCopyText = (text: string, field: 'email' | 'phone') => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleNextSpark = () => {
    setSparkIndex((prev) => (prev + 1) % MEMORY_SPARKS.length);
    setSparkCopied(false);
  };

  const handleUseSparkInPostcard = () => {
    const prompt = isArabic ? MEMORY_SPARKS[sparkIndex].ar : MEMORY_SPARKS[sparkIndex].en;
    setMessageText((prev) =>
      prev.trim()
        ? `${prev}\n\n${isArabic ? 'ذكرى أحببت مشاركتها:' : 'A memory I wanted to share:'} ${prompt}`
        : `${isArabic ? 'إجابة على سؤال الذكرى:' : 'My memory spark:'} ${prompt}\n`
    );
    const el = document.getElementById('postcard-studio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopySpark = () => {
    const prompt = isArabic ? MEMORY_SPARKS[sparkIndex].ar : MEMORY_SPARKS[sparkIndex].en;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(prompt).catch(() => {});
    }
    setSparkCopied(true);
    setTimeout(() => setSparkCopied(false), 2000);
  };

  const handlePostcardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `ATHR-${Math.floor(10000 + Math.random() * 90000)}`;
    setReceiptCode(refId);
    setIsSent(true);

    if (alsoSignGuestbook && senderName.trim() && messageText.trim()) {
      setGuestEntries((prev) => [
        {
          id: `gb-${Date.now()}`,
          name: senderName.trim(),
          city: isArabic ? currentHub.nameAr : currentHub.nameEn,
          message: messageText.trim().slice(0, 180),
          mood: 'heart',
          likes: 1,
          likedByMe: true,
          rotation: Math.round((Math.random() * 4 - 2) * 10) / 10,
          dateLabel: isArabic ? 'الآن' : 'Just now',
        },
        ...prev,
      ]);
    }
  };

  const handleDownloadPostcardReceipt = () => {
    const content = isArabic
      ? [
          'بطاقة بريدية مرسلة إلى فريق أثر ذكرى',
          '====================================',
          `رقم المرجع: ${receiptCode}`,
          `المرسل: ${senderName || 'زائر كريم'}`,
          `وسيلة التواصل: ${senderContact || '—'}`,
          `الموضوع: ${activeTopic.labelAr}`,
          `المستشار المختص: ${activeTopic.consultantAr}`,
          '',
          'نص الرسالة:',
          messageText || '—',
        ].join('\n')
      : [
          'Athr Thakra — Heritage Postcard Receipt',
          '=======================================',
          `Reference: ${receiptCode}`,
          `From: ${senderName || 'Valued Guest'}`,
          `Contact: ${senderContact || '—'}`,
          `Topic: ${activeTopic.labelEn}`,
          `Assigned Steward: ${activeTopic.consultantEn}`,
          '',
          'Message:',
          messageText || '—',
        ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `athr-postcard-${receiptCode || 'receipt'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetPostcard = () => {
    setIsSent(false);
    setMessageText('');
  };

  const handleToggleLike = (id: string) => {
    setGuestEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              likedByMe: !entry.likedByMe,
              likes: entry.likedByMe ? entry.likes - 1 : entry.likes + 1,
            }
          : entry
      )
    );
  };

  const handleAddGuestbookNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gbName.trim() || !gbNote.trim()) return;
    setGuestEntries((prev) => [
      {
        id: `gb-${Date.now()}`,
        name: gbName.trim(),
        city: gbCity,
        message: gbNote.trim(),
        mood: gbMood,
        likes: 1,
        likedByMe: true,
        rotation: Math.round((Math.random() * 5 - 2.5) * 10) / 10,
        dateLabel: isArabic ? 'الآن' : 'Just now',
      },
      ...prev,
    ]);
    setGbName('');
    setGbNote('');
  };

  const handleQuizAnswer = (points: number) => {
    const updatedScore = quizScore + points;
    setQuizScore(updatedScore);
    if (quizStep + 1 < QUIZ_QUESTIONS.length) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const getQuizProfile = () => {
    if (quizScore >= 8) {
      return {
        titleEn: 'Keeper of the Majlis Archive',
        titleAr: 'أمين أرشيف المجلس العائلي',
        descEn:
          'Your family already treasures its stories! A private Athr Thakra vault will keep your photos lossless and invite every branch of the family.',
        descAr:
          'عائلتكم تعتز بحكاياتها فعلاً! ستمنحكم خزنة أثر ذكرى حفظاً بالدقة الكاملة ومشاركة آمنة مع جميع أفراد الأسرة.',
      };
    }
    if (quizScore >= 5) {
      return {
        titleEn: 'Rising Family Storyteller',
        titleAr: 'راوي ذكريات العائلة الصاعد',
        descEn:
          'You have wonderful moments scattered across chats and albums. Bringing them into one digital wall and recording one elder interview will transform your archive.',
        descAr:
          'لديكم لحظات رائعة مبعثرة بين المحادثات والألبومات؛ جمعها في جدار واحد وتوثيق حكاية بصوت الكبار سيصنع فرقاً مذهلاً.',
      };
    }
    return {
      titleEn: 'First-Step Heritage Pioneer',
      titleAr: 'رائد حفظ الإرث العائلي',
      descEn:
        'Now is the perfect moment to begin! Book a free 15-minute chat below and our team will guide you through scanning your first 10 heirloom photographs.',
      descAr:
        'هذا هو الوقت الأنسب للبدء! احجز جلسة مجانية لمدة ١٥ دقيقة أدناه وسيرشدك فريقنا لرقمنة أول ١٠ صور عائلية بسهولة.',
    };
  };

  const postcardSurfaceClass =
    theme === 'desert'
      ? 'bg-[#FAF3E4] border-[#D8C29D]'
      : theme === 'sadu'
      ? 'bg-[#F8EFE6] border-[#C99B7B]'
      : 'bg-[#F3E9D6] border-[#C5AF89]';

  const stampConfig: Record<
    StampId,
    { labelEn: string; labelAr: string; bg: string; accent: string; code: string }
  > = {
    fort: {
      labelEn: 'Al Jahili',
      labelAr: 'الجاهلي',
      bg: 'bg-[#8C482A]',
      accent: 'text-[#FAF3E4]',
      code: 'UAE 1971',
    },
    palm: {
      labelEn: 'Oasis Palm',
      labelAr: 'واحة النخيل',
      bg: 'bg-[#4A5D3F]',
      accent: 'text-[#F6F1E6]',
      code: 'AL AIN',
    },
    coffee: {
      labelEn: 'Majlis Dallah',
      labelAr: 'دلة المجلس',
      bg: 'bg-[#4A2E1B]',
      accent: 'text-[#EAD2A7]',
      code: 'MAJLIS',
    },
    dhow: {
      labelEn: 'Pearl Dhow',
      labelAr: 'شراع اللؤلؤ',
      bg: 'bg-[#3A4D5C]',
      accent: 'text-[#F3EBDD]',
      code: 'GULF',
    },
  };

  const activeStamp = stampConfig[stamp];
  const quizProfile = getQuizProfile();

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="min-h-screen bg-[#FBF8F2] text-[#3B2314]">
      {/* Top Breadcrumb Bar */}
      <div className="bg-[#F4EBDC] border-b border-[#E2D4BD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-semibold text-[#4A2E1B] hover:text-[#8C482A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isArabic ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{isArabic ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
            </button>
            <span className="text-[#B59B78]" aria-hidden="true">
              /
            </span>
            <span className="text-[#7D5D3E] font-medium">
              {isArabic ? 'مجلس التواصل التفاعلي' : 'Interactive Contact Majlis'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-[#6E4B2F]">
            <button
              type="button"
              onClick={onOpenFeatures}
              className="hover:text-[#3B2314] transition-colors cursor-pointer"
            >
              {isArabic ? 'أدلة الميزات الخمس' : '5 Feature Guides'}
            </button>
            <span className="text-[#C7B293]" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenFaq}
              className="hover:text-[#3B2314] transition-colors cursor-pointer"
            >
              {isArabic ? 'الأسئلة الشائعة' : 'FAQ'}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs sm:text-sm font-medium text-[#826347] mb-2">
            {isArabic
              ? 'تواصل معنا · أرسل بطاقة بريدية · شارك في دفتر المجلس · احجز استشارة'
              : 'Contact Us · Send a Heritage Postcard · Sign the Majlis Guestbook · Book a Chat'}
          </div>
          <h1
            className={`text-3xl sm:text-5xl font-bold text-[#331C0E] leading-[1.15] text-balance ${
              isArabic ? 'font-arabic-serif' : 'font-serif'
            }`}
          >
            {isArabic
              ? 'مرحباً بك في مجلس التواصل — اكتب لنا بطريقتك'
              : 'Welcome to the Contact Majlis — Say Hello Your Way'}
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-[#5F4532] leading-relaxed">
            {isArabic
              ? 'صمّم بطاقة بريدية تراثية لفريقنا، اسحب سؤال ذكريات ممتع لعائلتك، اختبر جاهزية أرشيفك، أو وقّع في دفتر زوار أثر ذكرى.'
              : 'Craft a custom heritage postcard to our team, draw a family memory prompt, take our 30-second Archivist Quiz, or sign the live Majlis Guestbook.'}
          </p>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE HERITAGE POSTCARD COMPOSER */}
      <section
        id="postcard-studio"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Controls & Form */}
          <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFE5D5]">
              <h2
                className={`text-xl sm:text-2xl font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? '١. أرسل بطاقة بريدية لفريقنا' : '01. Craft & Send a Heritage Postcard'}
              </h2>
              <span className="text-xs font-medium text-[#8C482A]">
                {isArabic ? activeTopic.consultantAr : activeTopic.consultantEn}
              </span>
            </div>

            {isSent ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#8C482A] text-[#FAF5EB] border-4 border-[#E8D5B4] shadow-md flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3
                  className={`text-2xl font-bold text-[#381F10] ${
                    isArabic ? 'font-arabic-serif' : 'font-serif'
                  }`}
                >
                  {isArabic ? 'خُتمت بطاقتك وأُرسلت بنجاح!' : 'Sealed & Delivered to Our Majlis!'}
                </h3>
                <p className="text-sm text-[#5F4532] max-w-md mx-auto leading-relaxed">
                  {isArabic
                    ? `شكراً يا ${senderName || 'ضيفنا الكريم'}. استلم ${activeTopic.consultantAr} رسالتك وسيتواصل معك قريباً.`
                    : `Thank you, ${senderName || 'friend'}. ${activeTopic.consultantEn} has received your postcard and will reply shortly.`}
                </p>
                <div className="font-mono text-xs text-[#7A5B3E] tabular-nums">
                  {isArabic ? `رقم البطاقة: ${receiptCode}` : `Postcard Ref: ${receiptCode}`}
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadPostcardReceipt}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#E3C292]" />
                    <span>{isArabic ? 'احتفظ بنسخة من البطاقة' : 'Download Postcard Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetPostcard}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF7EE] hover:bg-[#EFE4CF] text-[#3B2314] text-xs sm:text-sm font-semibold rounded-lg border border-[#C5AF89] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#8C482A]" />
                    <span>{isArabic ? 'إرسال بطاقة أخرى' : 'Send Another Postcard'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePostcardSubmit} className="space-y-4">
                {/* Topic Selector */}
                <div>
                  <div className="text-xs font-bold text-[#4A2E1B] mb-2">
                    {isArabic ? 'اختر موضوع رسالتك' : 'What brings you to our Majlis today?'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTopic(t.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          topic === t.id
                            ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                            : 'bg-[#FAF7EE] text-[#5A3F2B] border-[#DFD2BA] hover:bg-[#EFE4CF]'
                        }`}
                      >
                        {isArabic ? t.labelAr : t.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme & Stamp Pickers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-bold text-[#4A2E1B] mb-1.5">
                      {isArabic ? 'ورق البطاقة' : 'Postcard Paper'}
                    </div>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { id: 'desert', en: 'Desert', ar: 'رملي' },
                          { id: 'sadu', en: 'Sadu', ar: 'سدو' },
                          { id: 'sepia', en: 'Sepia', ar: 'عتيق' },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTheme(item.id)}
                          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                            theme === item.id
                              ? 'bg-[#EFE4CF] border-[#8C482A] text-[#381F10]'
                              : 'bg-[#FAF7EE] border-[#DFD2BA] text-[#6E4B2F]'
                          }`}
                        >
                          {isArabic ? item.ar : item.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-[#4A2E1B] mb-1.5">
                      {isArabic ? 'اختر الطابع التراثي' : 'Choose Postage Stamp'}
                    </div>
                    <div className="flex gap-1.5">
                      {(Object.keys(stampConfig) as StampId[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setStamp(s)}
                          className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors truncate ${
                            stamp === s
                              ? 'bg-[#EFE4CF] border-[#8C482A] text-[#381F10]'
                              : 'bg-[#FAF7EE] border-[#DFD2BA] text-[#6E4B2F]'
                          }`}
                        >
                          {isArabic ? stampConfig[s].labelAr : stampConfig[s].labelEn}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Name & Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#4A2E1B] mb-1">
                      {isArabic ? 'الاسم الكريم' : 'Your Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={isArabic ? 'سعيد الشامسي' : 'Saeed Al-Shamsi'}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A2E1B] mb-1">
                      {isArabic ? 'البريد الإلكتروني أو الهاتف' : 'Email or Phone'}
                    </label>
                    <input
                      type="text"
                      required
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1">
                    {isArabic ? 'اكتب رسالتك على البطاقة' : 'Write Your Postcard Note'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={isArabic ? activeTopic.promptAr : activeTopic.promptEn}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#5F4532] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={alsoSignGuestbook}
                    onChange={(e) => setAlsoSignGuestbook(e.target.checked)}
                    className="w-4 h-4 accent-[#8C482A]"
                  />
                  <span>
                    {isArabic
                      ? 'شارك تحيتي أيضاً على لوحة دفتر زوار المجلس بالأسفل'
                      : 'Also pin my greeting to the live Majlis Guestbook below'}
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E3C292]" />
                  <span>
                    {isArabic ? 'اختم البطاقة بالشمع وأرسلها الآن' : 'Stamp Wax Seal & Send Postcard'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Live Tactile Heritage Postcard Preview */}
          <div className="lg:col-span-6">
            <div className="relative pt-3">
              <WashiTape
                className="-top-0.5 left-1/2 -translate-x-1/2"
                rotation={-1.5}
                width="w-28"
                height="h-6"
              />
              <div
                className={`relative rounded-xl border p-6 sm:p-8 shadow-[0_14px_34px_rgba(62,48,37,0.12)] transition-colors ${postcardSurfaceClass}`}
              >
                {/* Decorative Sadu top stripe when Sadu paper selected */}
                {theme === 'sadu' && (
                  <div className="absolute top-0 inset-x-0 h-2 rounded-t-xl sadu-border opacity-85" />
                )}

                {/* Postcard Header: Postmark & Stamp */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-dashed border-[#CBB48F]">
                  <div>
                    <div className="text-[11px] font-mono tracking-widest uppercase text-[#8C482A]">
                      {isArabic ? 'بريد مجلس أثر ذكرى' : 'ATHR THAKRA AIRMAIL'}
                    </div>
                    <div
                      className={`mt-1 text-xl sm:text-2xl font-bold text-[#381F10] ${
                        isArabic ? 'font-arabic-serif' : 'font-serif'
                      }`}
                    >
                      {isArabic ? 'بطاقة ذكرى وتحية' : 'Heritage Postcard'}
                    </div>
                    <div className="text-xs text-[#7A5B3E] mt-0.5">
                      {isArabic ? activeTopic.labelAr : activeTopic.labelEn} ·{' '}
                      {isArabic ? currentHub.nameAr : currentHub.nameEn}
                    </div>
                  </div>

                  {/* Custom Postage Stamp */}
                  <div
                    className={`w-20 h-24 p-2 rounded-xs border-2 border-dashed border-[#FAF3E4]/75 shadow-sm flex flex-col items-center justify-between text-center shrink-0 ${activeStamp.bg} ${activeStamp.accent}`}
                  >
                    <span className="text-[9px] font-mono tracking-wider opacity-85">
                      {activeStamp.code}
                    </span>
                    <Sparkles className="w-5 h-5 opacity-90" />
                    <span className="text-[10px] font-bold leading-tight">
                      {isArabic ? activeStamp.labelAr : activeStamp.labelEn}
                    </span>
                  </div>
                </div>

                {/* Postcard Split Body */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-6 min-h-[210px]">
                  <div className="sm:col-span-7 sm:border-e sm:border-dashed sm:border-[#CBB48F] sm:pe-5 flex flex-col justify-between">
                    <p
                      className={`text-base sm:text-lg text-[#3B2314] leading-relaxed whitespace-pre-line break-words ${
                        isArabic ? 'font-arabic-serif' : 'font-serif italic'
                      }`}
                    >
                      {messageText.trim()
                        ? messageText
                        : isArabic
                        ? 'ابدأ الكتابة لتشاهد بطاقتك البريدية التراثية تتشكل أمامك لحظة بلحظة...'
                        : 'Start typing on the left to watch your personalized heritage postcard come to life...'}
                    </p>
                    <div className="mt-5 pt-3 border-t border-[#E6D7BE] text-xs text-[#7A5B3E]">
                      {isArabic ? 'مع خالص التحية،' : 'Warm regards,'}{' '}
                      <span className="font-bold text-[#381F10]">
                        {senderName.trim() || (isArabic ? 'اسمك هنا' : 'Your Name')}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-5 flex flex-col justify-between space-y-4 text-xs text-[#5F4532]">
                    <div className="space-y-2.5">
                      <div className="border-b border-[#D9C6A5] pb-1.5">
                        <span className="text-[#8C6D4D]">{isArabic ? 'إلى:' : 'TO:'}</span>{' '}
                        <span className="font-semibold text-[#381F10]">
                          {isArabic ? activeTopic.consultantAr : activeTopic.consultantEn}
                        </span>
                      </div>
                      <div className="border-b border-[#D9C6A5] pb-1.5">
                        <span className="text-[#8C6D4D]">{isArabic ? 'من:' : 'FROM:'}</span>{' '}
                        <span className="font-semibold text-[#381F10]">
                          {senderName.trim() || (isArabic ? 'ضيف أثر ذكرى' : 'Athr Thakra Guest')}
                        </span>
                      </div>
                      <div className="border-b border-[#D9C6A5] pb-1.5 truncate">
                        <span className="text-[#8C6D4D]">{isArabic ? 'تواصل:' : 'REPLY:'}</span>{' '}
                        <span className="font-mono text-[11px]">
                          {senderContact.trim() || 'heritage@athr.ae'}
                        </span>
                      </div>
                    </div>

                    {/* Wax Seal Indicator */}
                    <div className="flex items-center justify-end">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center text-center border-2 transition-transform duration-300 ${
                          isSent
                            ? 'bg-[#8C482A] border-[#D9B684] text-[#FAF5EB] scale-105 shadow-md'
                            : 'bg-[#EADBC1] border-[#C5AF89] text-[#7A5B3E]'
                        }`}
                      >
                        <span className="text-[10px] font-bold leading-tight px-1">
                          {isSent
                            ? isArabic
                              ? 'مختوم ✓'
                              : 'SEALED ✓'
                            : isArabic
                            ? 'ختم الشمع'
                            : 'WAX SEAL'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TWO ENTERTAINING INTERACTIVE ACTIVITIES (Memory Spark Deck + Archivist Mini-Quiz) */}
      <section className="bg-[#F5EEE3] border-y border-[#E4D7C4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Activity A: Interactive Family Memory Spark Deck */}
          <div className="bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#826347] mb-2">
                <span>
                  {isArabic
                    ? `نشاط تفاعلي · بطاقة ${sparkIndex + 1} من ${MEMORY_SPARKS.length}`
                    : `Interactive Activity · Card ${sparkIndex + 1} of ${MEMORY_SPARKS.length}`}
                </span>
                <span className="font-semibold text-[#8C482A]">
                  {isArabic ? MEMORY_SPARKS[sparkIndex].tagAr : MEMORY_SPARKS[sparkIndex].tagEn}
                </span>
              </div>
              <h2
                className={`text-2xl font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? 'اسحب سؤال ذكريات لليلة العائلة' : 'Draw a Family Memory Spark'}
              </h2>
              <p className="mt-1.5 text-sm text-[#5F4532]">
                {isArabic
                  ? 'اضغط لتبديل البطاقة واحصل على سؤال دافئ تبدأ به حديثاً جميلاً في المجلس أو تشاركه معنا.'
                  : 'Shuffle the deck for a conversation starter to ask your parents tonight—or answer it in your postcard to us.'}
              </p>

              {/* Active Prompt Card */}
              <div className="mt-5 p-6 bg-[#FAF3E4] border border-[#DFCCA8] rounded-xl min-h-[135px] flex items-center justify-center text-center">
                <p
                  className={`text-lg sm:text-xl font-bold text-[#381F10] leading-relaxed text-balance ${
                    isArabic ? 'font-arabic-serif' : 'font-serif italic'
                  }`}
                >
                  “{isArabic ? MEMORY_SPARKS[sparkIndex].ar : MEMORY_SPARKS[sparkIndex].en}”
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleNextSpark}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Shuffle className="w-4 h-4 text-[#E3C292]" />
                <span>{isArabic ? 'اسحب سؤالاً آخر' : 'Draw Next Question'}</span>
              </button>

              <button
                type="button"
                onClick={handleUseSparkInPostcard}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF7EE] hover:bg-[#EFE4CF] text-[#3B2314] text-xs sm:text-sm font-semibold rounded-lg border border-[#C5AF89] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#8C482A]" />
                <span>{isArabic ? 'أجب في بطاقتي' : 'Answer in Postcard'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopySpark}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#6E4B2F] hover:text-[#381F10] cursor-pointer"
              >
                {sparkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#8C482A]" />
                    <span>{isArabic ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'نسخ السؤال' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Activity B: 30-Second Family Archivist Quiz */}
          <div className="bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#826347] mb-2 tabular-nums">
                <span>
                  {isArabic ? 'اختبار سريع · ٣ أسئلة ممتعة' : '30-Second Quiz · 3 Fun Questions'}
                </span>
                <span className="font-semibold text-[#8C482A]">
                  {quizFinished
                    ? isArabic
                      ? 'النتيجة جاهزة'
                      : 'Result Ready'
                    : `${quizStep + 1} / ${QUIZ_QUESTIONS.length}`}
                </span>
              </div>
              <h2
                className={`text-2xl font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? 'ما هو لقبك في حفظ الذكريات؟' : 'Discover Your Family Archivist Title'}
              </h2>

              {!quizFinished ? (
                <div className="mt-5 space-y-3">
                  <p className="text-sm sm:text-base font-bold text-[#4A2E1B]">
                    {isArabic ? QUIZ_QUESTIONS[quizStep].qAr : QUIZ_QUESTIONS[quizStep].qEn}
                  </p>
                  <div className="space-y-2">
                    {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuizAnswer(opt.score)}
                        className="w-full text-start px-4 py-3 bg-[#FAF7EE] hover:bg-[#EFE4CF] border border-[#DFD2BA] hover:border-[#8C482A] rounded-lg text-sm font-medium text-[#3B2314] transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <span>{isArabic ? opt.labelAr : opt.labelEn}</span>
                        {isArabic ? (
                          <ArrowLeft className="w-4 h-4 text-[#8C482A] shrink-0" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-[#8C482A] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-5 p-5 bg-[#FAF3E4] border border-[#DFCCA8] rounded-xl space-y-3">
                  <div className="flex items-center gap-2.5 text-[#8C482A]">
                    <Award className="w-6 h-6" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {isArabic ? 'لقبك العائلي' : 'Your Archivist Title'}
                    </span>
                  </div>
                  <h3
                    className={`text-xl sm:text-2xl font-bold text-[#381F10] ${
                      isArabic ? 'font-arabic-serif' : 'font-serif'
                    }`}
                  >
                    {isArabic ? quizProfile.titleAr : quizProfile.titleEn}
                  </h3>
                  <p className="text-sm text-[#5F4532] leading-relaxed">
                    {isArabic ? quizProfile.descAr : quizProfile.descEn}
                  </p>
                </div>
              )}
            </div>

            {quizFinished && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMessageText(
                      isArabic
                        ? `أكملت اختبار أثر ذكرى ولقبي هو «${quizProfile.titleAr}»! أود معرفة أفضل خطوة قادمة لحفظ صور عائلتنا.`
                        : `I took the Athr Thakra Quiz and got "${quizProfile.titleEn}"! I'd love your advice on our next step.`
                    );
                    const el = document.getElementById('postcard-studio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E3C292]" />
                  <span>{isArabic ? 'أرسل نتيجتي للفريق' : 'Share Result With Team'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FAF7EE] hover:bg-[#EFE4CF] text-[#3B2314] text-xs sm:text-sm font-semibold rounded-lg border border-[#C5AF89] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#8C482A]" />
                  <span>{isArabic ? 'إعادة الاختبار' : 'Retake Quiz'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE UAE MAJLIS HUBS & 15-MIN CONSULTATION BOOKING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Emirate Selector */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 sm:p-7 space-y-5">
            <div>
              <div className="text-xs font-semibold text-[#8C482A] mb-1">
                {isArabic ? 'مراكزنا التراثية في الإمارات' : 'Our Heritage Studios Across the UAE'}
              </div>
              <h2
                className={`text-2xl font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? 'اختر أقرب مجلس إليك' : 'Explore Our 4 Emirate Majlis Hubs'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(hubs) as HubId[]).map((hubKey) => (
                <button
                  key={hubKey}
                  type="button"
                  onClick={() => {
                    setActiveHub(hubKey);
                    setSlotBooked(false);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    activeHub === hubKey
                      ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                      : 'bg-[#FAF7EE] text-[#5A3F2B] border-[#DFD2BA] hover:bg-[#EFE4CF]'
                  }`}
                >
                  {isArabic ? hubs[hubKey].nameAr : hubs[hubKey].nameEn}
                </button>
              ))}
            </div>

            <div className="p-5 bg-[#FAF7EE] border border-[#E6DAC6] rounded-xl space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className={`text-xl font-bold text-[#381F10] ${
                    isArabic ? 'font-arabic-serif' : 'font-serif'
                  }`}
                >
                  {isArabic ? `مجلس ${currentHub.nameAr}` : `${currentHub.nameEn} Heritage Studio`}
                </h3>
                <span className="text-xs text-[#7A5B3E] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8C482A]" />
                  <span>{isArabic ? currentHub.hoursAr : currentHub.hoursEn}</span>
                </span>
              </div>

              <div className="text-sm text-[#5F4532] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8C482A] shrink-0 mt-0.5" />
                <span>{isArabic ? currentHub.districtAr : currentHub.districtEn}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#6C503A] leading-relaxed">
                {isArabic ? currentHub.specialtyAr : currentHub.specialtyEn}
              </p>

              <div className="pt-3 border-t border-[#E6DAC6] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyText(currentHub.email, 'email')}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FFFDF9] hover:bg-[#EFE4CF] border border-[#DFD2BA] rounded-lg text-xs font-semibold text-[#3B2314] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#8C482A] shrink-0" />
                    <span className="font-mono">{currentHub.email}</span>
                  </span>
                  <span className="text-[#8C482A] shrink-0">
                    {copiedField === 'email'
                      ? isArabic
                        ? 'تم النسخ'
                        : 'Copied'
                      : isArabic
                      ? 'نسخ'
                      : 'Copy'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyText(currentHub.phone, 'phone')}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FFFDF9] hover:bg-[#EFE4CF] border border-[#DFD2BA] rounded-lg text-xs font-semibold text-[#3B2314] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Phone className="w-3.5 h-3.5 text-[#8C482A] shrink-0" />
                    <span className="font-mono tabular-nums" dir="ltr">
                      {currentHub.phone}
                    </span>
                  </span>
                  <span className="text-[#8C482A] shrink-0">
                    {copiedField === 'phone'
                      ? isArabic
                        ? 'تم النسخ'
                        : 'Copied'
                      : isArabic
                      ? 'نسخ'
                      : 'Copy'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick 15-Min Archival Coffee Chat Slot Picker */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8C482A]">
              <Calendar className="w-4 h-4" />
              <span>{isArabic ? 'حجز سريع ومجاني · ١٥ دقيقة' : 'Free 15-Min Archival Chat'}</span>
            </div>
            <h3
              className={`text-xl font-bold text-[#381F10] ${
                isArabic ? 'font-arabic-serif' : 'font-serif'
              }`}
            >
              {isArabic
                ? `احجز جلسة تعريفية مع مجلس ${currentHub.nameAr}`
                : `Reserve a Quick Call With ${currentHub.nameEn}`}
            </h3>
            <p className="text-xs sm:text-sm text-[#5F4532] leading-relaxed">
              {isArabic
                ? 'اختر الموعد المناسب لك لمساعدتك في إنشاء أول ألبوم رقمي أو رقمنة صور العائلة.'
                : 'Pick a time slot for a friendly walkthrough on setting up your family album or scanning vintage prints.'}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setSlotBooked(false);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                    selectedSlot === slot
                      ? 'bg-[#EFE4CF] border-[#8C482A] text-[#381F10]'
                      : 'bg-[#FAF7EE] border-[#DFD2BA] text-[#5F4532] hover:bg-[#F5EEE3]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>

            {slotBooked ? (
              <div className="p-4 bg-[#F5EEE3] border border-[#C5AF89] rounded-lg text-xs sm:text-sm text-[#381F10] space-y-1">
                <div className="font-bold inline-flex items-center gap-1.5 text-[#8C482A]">
                  <Check className="w-4 h-4" />
                  <span>{isArabic ? 'تم حجز موعدك المبدئي!' : 'Slot Reserved!'}</span>
                </div>
                <p className="text-[#5F4532]">
                  {isArabic
                    ? `موعدك في ${selectedSlot} مع مجلس ${currentHub.nameAr}. أرسل بطاقتك بالأعلى لتأكيد وسيلة التواصل.`
                    : `Held for ${selectedSlot} with our ${currentHub.nameEn} studio. Send your postcard above so we know how to reach you.`}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSlotBooked(true)}
                className="w-full py-2.5 px-4 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {isArabic ? `تأكيد موعد (${selectedSlot})` : `Hold Slot (${selectedSlot})`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: LIVE INTERACTIVE MAJLIS GUESTBOOK */}
      <section className="bg-[#EFE4CF] border-t border-[#DFD0B6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-semibold text-[#8C482A] mb-1">
                {isArabic ? 'دفتر زوار المجلس التفاعلي' : 'Live Majlis Guestbook'}
              </div>
              <h2
                className={`text-2xl sm:text-3xl font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? 'اترك أثراً أو كلمة طيبة للزوار' : 'Sign Our Community Wall & Send Warmth'}
              </h2>
            </div>
            <span className="text-xs text-[#6E4B2F] tabular-nums">
              {isArabic
                ? `${guestEntries.length} رسالة عائلية مثبتة · اضغط على القلب للتفاعل`
                : `${guestEntries.length} pinned family greetings · Tap the heart to appreciate`}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Quick Sign-In Note Form */}
            <form
              onSubmit={handleAddGuestbookNote}
              className="lg:col-span-4 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-4"
            >
              <h3
                className={`text-lg font-bold text-[#381F10] ${
                  isArabic ? 'font-arabic-serif' : 'font-serif'
                }`}
              >
                {isArabic ? 'أضف بطاقتك في دفتر الزوار' : 'Pin Your Greeting'}
              </h3>

              <input
                type="text"
                required
                value={gbName}
                onChange={(e) => setGbName(e.target.value)}
                placeholder={isArabic ? 'اسمك أو عائلتك' : 'Your name or family'}
                className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={gbCity}
                  onChange={(e) => setGbCity(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-xs font-semibold text-[#3B2314]"
                >
                  <option value={isArabic ? 'أبوظبي' : 'Abu Dhabi'}>
                    {isArabic ? 'أبوظبي' : 'Abu Dhabi'}
                  </option>
                  <option value={isArabic ? 'دبي' : 'Dubai'}>{isArabic ? 'دبي' : 'Dubai'}</option>
                  <option value={isArabic ? 'العين' : 'Al Ain'}>{isArabic ? 'العين' : 'Al Ain'}</option>
                  <option value={isArabic ? 'الشارقة' : 'Sharjah'}>
                    {isArabic ? 'الشارقة' : 'Sharjah'}
                  </option>
                  <option value={isArabic ? 'الإمارات' : 'UAE'}>{isArabic ? 'الإمارات' : 'UAE'}</option>
                </select>

                <div className="flex gap-1">
                  {(
                    [
                      { id: 'coffee', icon: Coffee, label: 'Coffee' },
                      { id: 'heart', icon: Heart, label: 'Heart' },
                      { id: 'camera', icon: Camera, label: 'Camera' },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setGbMood(m.id)}
                        aria-label={m.label}
                        className={`flex-1 flex items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                          gbMood === m.id
                            ? 'bg-[#3B2314] text-[#E3C292] border-[#3B2314]'
                            : 'bg-[#FAF7EE] text-[#6E4B2F] border-[#D8C7AA]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <textarea
                required
                rows={3}
                value={gbNote}
                onChange={(e) => setGbNote(e.target.value)}
                placeholder={
                  isArabic
                    ? 'اكتب ذكرى قصيرة أو تحية لطيفة للعائلات...'
                    : 'Write a short memory or warm greeting...'
                }
                className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />

              <button
                type="submit"
                className="w-full py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {isArabic ? 'تثبيت في دفتر الزوار' : 'Pin Note to Guestbook'}
              </button>
            </form>

            {/* Pinned Guestbook Notes */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {guestEntries.map((entry) => {
                const MoodIcon =
                  entry.mood === 'coffee' ? Coffee : entry.mood === 'camera' ? Camera : Heart;
                return (
                  <article
                    key={entry.id}
                    style={{ transform: `rotate(${entry.rotation}deg)` }}
                    className="relative bg-[#FAF6EC] border border-[#DFCCA8] rounded-md p-5 pt-7 shadow-sm hover:rotate-0 transition-transform duration-200 flex flex-col justify-between gap-4"
                  >
                    <WashiTape
                      className="-top-2.5 left-1/2 -translate-x-1/2"
                      rotation={entry.rotation >= 0 ? -3 : 3}
                      width="w-20"
                      height="h-5"
                    />
                    <p className="text-sm text-[#3B2314] leading-relaxed">{entry.message}</p>
                    <div className="pt-3 border-t border-[#EAE0CE] flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 rounded-md bg-[#EFE4CF] text-[#8C482A] flex items-center justify-center shrink-0">
                          <MoodIcon className="w-3.5 h-3.5" />
                        </span>
                        <div className="truncate">
                          <div className="font-bold text-[#381F10] truncate">{entry.name}</div>
                          <div className="text-[11px] text-[#7A5B3E]">
                            {entry.city} · {entry.dateLabel}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleLike(entry.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors cursor-pointer tabular-nums shrink-0 ${
                          entry.likedByMe
                            ? 'bg-[#8C482A] text-[#FAF5EB] border-[#8C482A]'
                            : 'bg-[#FFFDF9] text-[#6E4B2F] border-[#DFD2BA] hover:bg-[#EFE4CF]'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${entry.likedByMe ? 'fill-current' : ''}`}
                        />
                        <span>{entry.likes}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
