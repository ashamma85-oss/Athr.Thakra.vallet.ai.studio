import React from 'react';
import { Heart, Sparkles, Compass, Clock } from 'lucide-react';
import { MemoryItem } from './MemoryWallSection';

interface AboutUsSectionProps {
  isArabic: boolean;
  onSelectMemory?: (memory: MemoryItem) => void;
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  isArabic,
  onSelectMemory,
}) => {
  const heroMemory: MemoryItem = {
    id: 'about-hero-family',
    type: 'polaroid',
    title: isArabic ? 'أجيال العائلة على ضفاف الإمارات' : 'Generations Together at Golden Hour',
    image: '/assets/aistudio/IMG_1926_d399d8fc.jpeg',
    rotation: 0,
    date: isArabic ? 'الحاضر المتصل بالجذور' : 'Present Rooted in Heritage',
    location: isArabic ? 'كورنيش الإمارات' : 'UAE Waterfront',
    description: isArabic
      ? 'ثلاثة أجيال تجمعها المحبة والابتسامة تحت ظلال النخيل وأمام أفق الإمارات المزدهر، حيث تتوارث العائلة قصصها وإرثها بفخر.'
      : 'Three generations gathered beneath the palms against the UAE skyline—a living portrait of family warmth, continuity, and shared memory.',
  };

  const storyMemory: MemoryItem = {
    id: 'about-story-album',
    type: 'polaroid',
    title: isArabic ? 'تقليب ألبوم الذكريات في المجلس' : 'Sharing the Family Album in the Majlis',
    image: '/assets/aistudio/IMG_2039_21a3db7e.jpeg',
    rotation: 0,
    date: isArabic ? 'لحظات الدفء العائلي' : 'Family Gathering',
    location: isArabic ? 'المجلس العائلي' : 'Family Majlis',
    description: isArabic
      ? 'الأب والأم والأبناء يجلسون على وسائد السدو لتقليب صفحات الألبوم القديم، حيث تتحول الصور الصامتة إلى حكايات حية يتناقلها الجميع.'
      : 'Parents and children seated together on traditional Sadu cushions, turning the pages of an heirloom album and bringing family history to life.',
  };

  const heritageGallery: Array<MemoryItem & { captionEn: string; captionAr: string }> = [
    {
      id: 'about-gal-majlis',
      type: 'polaroid',
      title: isArabic ? 'حكايات الجدة لأحفادها' : 'Grandmother’s Majlis Storytelling',
      image: '/assets/aistudio/IMG_2035_e66e792a.jpeg',
      rotation: 0,
      date: isArabic ? 'روايات الأجداد الشفهية' : 'Oral Heritage Archive',
      location: isArabic ? 'مجلس البيت الكبير' : 'Traditional Majlis',
      captionEn: 'Elders passing down stories and heritage to younger generations.',
      captionAr: 'الجدة تروي حكايات الماضي الأصيل للأحفاد في دفء المجلس.',
      description: isArabic
        ? 'جلسة دافئة في المجلس تجمع الجدة بأحفادها لتوريث الحكايات الشعبية والذكريات العائلية بحضورها المحبب.'
        : 'An elder Emirati grandmother seated in the Majlis sharing cherished stories, books, and family heritage with captivated grandchildren.',
      hideVoiceMemo: true,
    },
    {
      id: 'about-gal-keepsakes',
      type: 'polaroid',
      title: isArabic ? 'صندوق الصور والقصائد والمخطوطات' : 'Suitcase of Portraits, Letters & Passports',
      image: '/assets/aistudio/IMG_2036_55576b74.jpeg',
      rotation: 0,
      date: isArabic ? '١٩٦٥ — ١٩٨٨' : '1965 — 1988',
      location: isArabic ? 'أرشيف المقتنيات الورقية' : 'Personal Keepsake Vault',
      captionEn: 'Handwritten Arabic poetry, vintage portraits, and treasured family documents.',
      captionAr: 'صور عتيقة وخطوط عربية وأشعار ووثائق سفر محفوظة في حقيبة الذكريات.',
      description: isArabic
        ? 'أيدٍ تحتضن صورة تاريخية بالأبيض والأسود فوق قصائد بخط اليد وجواز سفر قديم، شواهد مادية على مسيرة الأجداد.'
        : 'Hands gently holding a vintage monochrome portrait above handwritten Arabic verse and an archival passport—tangible traces of lives lived.',
      hideVoiceMemo: true,
    },
    {
      id: 'about-gal-portrait',
      type: 'polaroid',
      title: isArabic ? 'صورة العائلة الكلاسيكية القديمة' : 'Archival Family Portrait',
      image: '/assets/aistudio/IMG_2034_59f1e811.jpeg',
      rotation: 0,
      date: isArabic ? 'أرشيف السبعينيات' : '1970s Family Archive',
      location: isArabic ? 'استوديو العائلة التراثي' : 'Heritage Studio Portrait',
      captionEn: 'Preserving fragile creased photographs before time fades them.',
      captionAr: 'حفظ الصور الورقية النادرة من التلف قبل أن يطويها الزمن.',
      description: isArabic
        ? 'صورة عائلية أصلية تحمل آثار الزمن والطيات، تجسد سبب وجود «أثر ذكرى» لحماية هذه الكنوز ورقمنتها بأمان.'
        : 'An authentic creased family photograph of a father and children—a reminder of why preserving fragile prints digitally matters.',
      hideVoiceMemo: true,
    },
    {
      id: 'about-gal-talli',
      type: 'polaroid',
      title: isArabic ? 'حرفة التلي والاجتماع التراثي' : 'Traditional Talli Weaving Gathering',
      image: '/assets/aistudio/IMG_2033_26cc2b17.jpeg',
      rotation: 0,
      date: isArabic ? 'تراث الحرف الإماراتية' : 'Emirati Craft Heritage',
      location: isArabic ? 'البيت التراثي' : 'Heritage Courtyard',
      captionEn: 'Traditional Emirati craftsmanship and bonds shared between generations.',
      captionAr: 'أصالة حرفة التلي الإماراتية وترابط الأجيال في البيت التراثي.',
      description: isArabic
        ? 'مشهد تراثي يجمع الجدة بالفتيات حول كاجوجة التلي والأثواب المطرزة، تخليداً لقيم الحرفة والانتماء.'
        : 'A timeless monochrome gathering of an Emirati elder weaving traditional Talli braid beside young girls in embroidered heritage dress.',
      hideVoiceMemo: true,
    },
  ];

  const handleInspect = (item: MemoryItem) => {
    if (onSelectMemory) {
      onSelectMemory(item);
    }
  };

  const features = isArabic
    ? [
        {
          icon: Heart,
          title: 'ترابط الأجيال',
          desc: 'تقريب حكايات الآباء والأجداد وتجاربهم إلى قلوب الأجيال الشابة.',
        },
        {
          icon: Sparkles,
          title: 'حفظ الذكريات',
          desc: 'جمع الصور ومقاطع الفيديو والتسجيلات والقصص الثمينة في مكان واحد آمن.',
        },
        {
          icon: Compass,
          title: 'الاحتفاء بالتراث',
          desc: 'عكس الهوية الإماراتية الأصيلة وتقاليد المجلس والقيم الثقافية العريقة.',
        },
        {
          icon: Clock,
          title: 'استعادة اللحظات',
          desc: 'تحويل الذكريات المحفوظة إلى تجارب حية يمكن للعائلة زيارتها وتأملها دوماً.',
        },
      ]
    : [
        {
          icon: Heart,
          title: 'Connecting Generations',
          desc: 'Bringing family stories and experiences closer to younger generations.',
        },
        {
          icon: Sparkles,
          title: 'Preserving Memories',
          desc: 'Keeping meaningful photographs, videos and stories in one place.',
        },
        {
          icon: Compass,
          title: 'Celebrating Heritage',
          desc: 'Reflecting Emirati identity, traditions and cultural values.',
        },
        {
          icon: Clock,
          title: 'Reliving Moments',
          desc: 'Turning saved memories into experiences people can revisit.',
        },
      ];

  const values = isArabic
    ? [
        { title: 'الترابط', desc: 'جمع العائلات والأصدقاء والأجيال في مساحة واحدة.' },
        { title: 'الهوية', desc: 'الاحتفاء بجذورنا وثقافتنا وقصصنا الشخصية.' },
        { title: 'الحفظ', desc: 'حماية اللحظات الغالية من النسيان والاندثار.' },
        { title: 'الانتماء', desc: 'بناء مساحة يشعر فيها كل فرد أن لحكايته مكاناً.' },
        { title: 'الاستمرارية', desc: 'نقل الذكريات والخبرات من جيل إلى جيل.' },
      ]
    : [
        { title: 'Connection', desc: 'Bringing families, friends and generations together.' },
        { title: 'Identity', desc: 'Celebrating our roots, culture and personal stories.' },
        { title: 'Preservation', desc: 'Protecting meaningful moments from being forgotten.' },
        { title: 'Belonging', desc: 'Creating a space where everyone has a story to share.' },
        { title: 'Continuity', desc: 'Passing memories and experiences from one generation to another.' },
      ];

  return (
    <section
      id="about"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="bg-[#FBF8F2] text-[#3E3025] border-t border-[#E9DFD1]"
    >
      {/* 1. About Us Hero Banner with Waterfront Multigenerational Family Image */}
      <div
        onClick={() => handleInspect(heroMemory)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleInspect(heroMemory);
          }
        }}
        className="relative min-h-[480px] sm:min-h-[540px] flex items-center justify-center text-center px-6 py-20 text-white overflow-hidden cursor-pointer group"
        aria-label={isArabic ? 'عن أثر ذكرى - عرض الصورة العائلية' : 'About Athr Thakra - inspect family portrait'}
      >
        <img
          src="/assets/aistudio/IMG_1926_d399d8fc.jpeg"
          alt={
            isArabic
              ? 'عائلة إماراتية متعددة الأجيال أمام النخيل وأفق الإمارات'
              : 'Multigenerational Emirati family gathering along a palm-lined waterfront'
          }
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(36, 28, 20, 0.72) 0%, rgba(36, 28, 20, 0.48) 55%, rgba(36, 28, 20, 0.35) 100%)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#EAD6B6]">
            {isArabic ? 'تجربة ذاكرة حية · عن أثر ذكرى' : 'A Living Memory Experience'}
          </div>

          <h2
            className={`mt-4 text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.18] text-white text-balance ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
            }`}
          >
            {isArabic ? 'لكل ذكرى أثر لا يزول.' : 'Every Memory Leaves an أثر.'}
          </h2>

          <div className="mt-3 font-arabic-serif text-2xl sm:text-3xl text-[#E9D4B3]">
            {isArabic ? 'Every Memory Leaves an أثر' : 'لكل ذكرى أثر'}
          </div>

          <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-[#F6EEE4] leading-relaxed">
            {isArabic
              ? 'حيث تتحول اللحظات إلى حكايات، والحكايات إلى ذكريات، وتعيش الذكريات عبر الأجيال.'
              : 'Where moments become stories, stories become memories, and memories live across generations.'}
          </p>
        </div>
      </div>

      {/* 2. Who We Are */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
            {isArabic ? 'اكتشف هويتنا' : 'Discover Our Identity'}
          </div>

          <h3
            className={`text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium text-balance ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
            }`}
          >
            {isArabic ? 'من نحن' : 'Who We Are'}
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
            <p>
              {isArabic
                ? '«أثر ذكرى» هي محفظة رقمية للذكريات أُنشئت لتجمع الناس والحكايات والأجيال معاً عبر قوة الذاكرة المشتركة.'
                : 'Athr Thakra (أثر ذكرى) is a digital memory wallet created to bring people, stories and generations together through the power of memories.'}
            </p>
            <p>
              {isArabic
                ? 'نؤمن أن كل لحظة تحمل قصة تستحق أن تُحفظ؛ من اجتماعات العائلة وتجارب الطفولة إلى المناسبات الخاصة وتفاصيل الحياة اليومية.'
                : 'We believe that every moment has a story worth preserving. From family gatherings and childhood experiences to special celebrations and everyday moments, every memory deserves a place.'}
            </p>
            <p>
              {isArabic
                ? 'تتيح منصتنا للأفراد والأسر والأصدقاء جمع وتنظيم ومشاركة الصور والفيديوهات والتسجيلات الصوتية والقصص الشخصية في مساحة رقمية دافئة تعيد لتلك اللحظات حياتها.'
                : 'Our platform allows individuals, families and friends to collect, organize and share photographs, videos, voice recordings and personal stories in one meaningful digital space. More than storing memories, we aim to bring those moments back to life.'}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Quote Band — Our Belief */}
      <div className="bg-[#F5EEE3] px-6 py-16 border-y border-[#E9DFD1]">
        <div className="max-w-3xl mx-auto bg-[#FFFDF9] border border-[#E4D7C4] rounded-2xl px-8 py-12 sm:px-12 sm:py-14 text-center shadow-[0_10px_30px_rgba(62,48,37,0.06)]">
          <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
            {isArabic ? 'قناعتنا' : 'Our Belief'}
          </div>
          <h3
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`mt-4 text-2xl sm:text-4xl lg:text-[40px] font-medium leading-snug text-[#75583E] text-balance ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif italic'
            }`}
          >
            {isArabic
              ? 'قد تمضي اللحظات، لكن أثرها يبقى حاضراً في الذاكرة.'
              : 'Moments may fade, but their legacy lives on.'}
          </h3>
          <div
            dir={isArabic ? 'ltr' : 'rtl'}
            className={`mt-4 text-lg sm:text-2xl text-[#AE8958] ${
              isArabic ? 'font-serif italic' : 'font-arabic-serif'
            }`}
          >
            {isArabic
              ? 'Moments may fade, but their legacy lives on.'
              : 'قد تمضي اللحظات، لكن أثرها يبقى حاضراً في الذاكرة.'}
          </div>
        </div>
      </div>

      {/* 4. Our Story with Family Album Photo (IMG_2039) */}
      <div id="story" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
          {isArabic ? 'الإلهام وراء المشروع' : 'The Inspiration Behind Us'}
        </div>
        <h3
          className={`mt-2 text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium ${
            isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
          }`}
        >
          {isArabic ? 'قصتنا' : 'Our Story'}
        </h3>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <button
            type="button"
            onClick={() => handleInspect(storyMemory)}
            className="group relative overflow-hidden rounded-[5px_110px_5px_5px] bg-[#E8D9C5] shadow-[0_14px_34px_rgba(62,48,37,0.14)] border border-[#E4D7C4] cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE8958]"
          >
            <img
              src="/assets/aistudio/IMG_2039_21a3db7e.jpeg"
              alt={
                isArabic
                  ? 'عائلة إماراتية تتصفح ألبوم الصور معاً على وسائد السدو'
                  : 'Emirati family looking through a vintage photo album together on Sadu cushions'
              }
              className="w-full h-[340px] sm:h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </button>

          <div className="space-y-4 text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
            <p className="font-semibold text-[#4D3B2C]">
              {isArabic
                ? 'لكل جيل حكاية، ولكن ليس كل حكاية يُكتب لها أن تُروى وتُورّث.'
                : 'Every generation has a story, but not every story gets passed down.'}
            </p>
            <p>
              {isArabic
                ? 'وُلدت فكرة «أثر ذكرى» من قناعة عميقة بأن الذكريات لا ينبغي أن تتلاشى مع الزمن أو تبقى منسية في ألبومات قديمة وهواتف متفرقة.'
                : 'Athr Thakra was inspired by the belief that memories should not disappear with time or remain forgotten in old photographs and personal devices.'}
            </p>
            <p>
              {isArabic
                ? 'تحمل تجارب آبائنا وأجدادنا تفاصيل حياتهم وأفراحهم ونشأتهم وكيف بنوا أسرهم؛ وهذه اللحظات جزء أصيل من هويتنا تستحق أن تظل حية.'
                : 'The experiences of our parents and grandparents hold stories about how they lived, celebrated, grew up and built their families. These moments are part of our identity and deserve to be remembered.'}
            </p>
            <p>
              {isArabic
                ? 'نسعى لبناء جسر يربط الماضي بالحاضر والمستقبل، لنمنح الجميع فرصة توثيق حكاياتهم ومشاركتها مع أحبائهم.'
                : 'We aim to create a bridge between the past, present and future, giving everyone the opportunity to preserve their own stories and share them with the people who matter most.'}
            </p>
          </div>
        </div>
      </div>

      {/* 5. Vision & Mission */}
      <div id="vision" className="scroll-mt-24 max-w-6xl mx-auto px-6 pb-20">
        <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
          {isArabic ? 'غايتنا' : 'Our Purpose'}
        </div>
        <h3
          className={`mt-2 text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium ${
            isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
          }`}
        >
          {isArabic ? 'الرؤية والرسالة' : 'Vision & Mission'}
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="p-8 bg-[#FFFDF9] border border-[#E9DFD1] rounded-lg">
            <h4
              className={`text-2xl sm:text-[28px] text-[#75583E] mb-3 ${
                isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
              }`}
            >
              {isArabic ? 'رؤيتنا' : 'Our Vision'}
            </h4>
            <p className="text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
              {isArabic
                ? 'أن نصبح المساحة الرقمية الرائدة التي تصل الأجيال عبر حفظ الذكريات الشخصية وقصص العائلة والتراث الثقافي، لتكتشف أجيال الغد سيرة من سبقوهم وتعتز بها.'
                : 'To become a meaningful digital space that connects generations by preserving personal memories, family stories and cultural heritage, allowing future generations to discover and appreciate the lives of those who came before them.'}
            </p>
          </article>

          <article className="p-8 bg-[#FFFDF9] border border-[#E9DFD1] rounded-lg">
            <h4
              className={`text-2xl sm:text-[28px] text-[#75583E] mb-3 ${
                isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
              }`}
            >
              {isArabic ? 'رسالتنا' : 'Our Mission'}
            </h4>
            <p className="text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
              {isArabic
                ? 'جعل حفظ الذكريات تجربة شخصية وتفاعلية وفي متناول الجميع، عبر منصة رقمية مشتركة تُمكّن العائلات والأصدقاء من حفظ وتنظيم واستعادة لحظاتهم الثمينة.'
                : 'To make memory preservation personal, interactive and accessible by providing a shared digital platform where people can save, organize, revisit and exchange meaningful experiences with family and friends.'}
            </p>
          </article>
        </div>
      </div>

      {/* 6. What Makes Us Special */}
      <div className="bg-[#F5EEE3] py-20 px-6 border-y border-[#E9DFD1]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
              {isArabic ? 'تجربة أثر' : 'The Athr Experience'}
            </div>
            <h3
              className={`mt-2 text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium ${
                isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
              }`}
            >
              {isArabic ? 'ما الذي يميزنا؟' : 'What Makes Us Special?'}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#6D5D4D]">
              {isArabic
                ? 'أكثر من مجرد مساحة تخزين رقمية؛ نحن نصنع فرصاً للتواصل والتذكر واستعادة دفء الحياة معاً.'
                : 'More than a digital storage space, we create opportunities to connect, remember and experience life again.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className="bg-[#FFFDF9] p-6 border border-[#E7DDCF] rounded-lg transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5EEE3] border border-[#E7DDCF] flex items-center justify-center text-[#AE8958] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4
                    className={`text-xl text-[#75583E] mb-2 ${
                      isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#6D5D4D] leading-relaxed">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* 7. Our Values */}
      <div id="values" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
            {isArabic ? 'مبادئنا' : 'What We Stand For'}
          </div>
          <h3
            className={`mt-2 text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
            }`}
          >
            {isArabic ? 'قيمنا' : 'Our Values'}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#6D5D4D]">
            {isArabic
              ? 'كل ذكرى ترتبط بإنسان وقصة وشعور؛ وهذه هي القيم التي توجه منصتنا.'
              : 'Every memory is connected to a person, a story and a feeling. These are the values that guide our platform.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {values.map((val, idx) => (
            <article key={idx} className="border-t-2 border-[#AE8958] pt-5 px-2">
              <h4
                className={`text-xl text-[#75583E] mb-2 ${
                  isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
                }`}
              >
                {val.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#6D5D4D] leading-relaxed">{val.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* 8. Our Cultural Identity + Heritage Gallery of Uploaded Photos */}
      <div id="heritage" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="max-w-3xl space-y-4">
          <div className="text-[11px] font-bold tracking-[0.24em] uppercase text-[#AE8958]">
            {isArabic ? 'متجذرون في هويتنا' : 'Rooted in Our Identity'}
          </div>
          <h3
            className={`text-3xl sm:text-4xl lg:text-[42px] text-[#75583E] font-medium ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
            }`}
          >
            {isArabic ? 'هويتنا الثقافية' : 'Our Cultural Identity'}
          </h3>
          <p className="text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
            {isArabic
              ? 'تستلهم «أثر ذكرى» جمال التراث الإماراتي، لتعكس مكانة الأسرة والانتماء وفن الحكاية والحفاظ على الجذور الأصيلة.'
              : 'Inspired by the beauty of Emirati heritage, Athr Thakra reflects the importance of family, belonging, storytelling and preserving our roots.'}
          </p>
          <p className="text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
            {isArabic
              ? 'وتستمد هويتنا البصرية روحها من العناصر الإماراتية التقليدية، وألوان الرمال الدافئة، ونقوش السدو، وأجواء المجالس العائلية.'
              : 'Our visual identity draws inspiration from traditional Emirati elements, warm desert colours, Sadu patterns and the atmosphere of family gatherings.'}
          </p>
          <p className="text-sm sm:text-base text-[#6D5D4D] leading-relaxed">
            {isArabic
              ? 'فالتراث لدينا ليس مجرد تذكّر للماضي، بل هو حملٌ لقيمه وحكاياته وتجاربه نحو المستقبل.'
              : 'We believe that heritage is not only about remembering the past; it is about carrying its stories, values and experiences into the future.'}
          </p>
        </div>

        {/* 4-Photo Curated Heritage Gallery */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {heritageGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleInspect(item)}
              className="group text-start bg-[#FFFDF9] rounded-lg border border-[#E7DDCF] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE8958] flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8D9C5]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-1.5">
                <h4
                  className={`text-base font-bold text-[#4D3827] ${
                    isArabic ? 'font-arabic-serif' : 'font-serif'
                  }`}
                >
                  {item.title}
                </h4>
                <p className="text-xs text-[#6D5D4D] leading-relaxed">
                  {isArabic ? item.captionAr : item.captionEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 9. Final Message Quote Band */}
      <div id="our-message" className="scroll-mt-20 bg-[#75583E] text-white px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#EAD6B6]">
            {isArabic ? 'رسالتنا' : 'Our Message'}
          </div>
          <h3
            className={`mt-4 text-3xl sm:text-4xl lg:text-[48px] font-medium leading-tight text-balance ${
              isArabic ? 'font-arabic-serif font-bold' : 'font-serif'
            }`}
          >
            {isArabic
              ? 'قد تمر اللحظات، لكن أثرها يبقى.'
              : 'The moments may pass, but their أثر remains.'}
          </h3>
          <div className="mt-3 font-arabic-serif text-2xl sm:text-3xl text-[#E8D1AE]">
            {isArabic ? 'The moments may pass, but their أثر remains' : 'قد تمر اللحظات، لكن أثرها يبقى'}
          </div>
          <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-[#EADFD0] leading-relaxed">
            {isArabic
              ? 'سيأتي يومٌ تصبح فيه الذكريات التي نحفظها اليوم، أغلى الحكايات التي تعتز بها أجيال الغد.'
              : 'One day, the memories we preserve today will become the stories that future generations treasure tomorrow.'}
          </p>

          <div className="mt-9">
            <div className="font-serif text-2xl sm:text-3xl tracking-wide text-white">ATHR THAKRA</div>
            <div className="font-arabic-serif text-xl text-[#E8D1AE] mt-1">أثر ذكرى</div>
          </div>
        </div>
      </div>
    </section>
  );
};
