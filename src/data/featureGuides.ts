export type FeaturePageId =
  | 'digital-album'
  | 'family-sharing'
  | 'video-uploads'
  | 'custom-walls'
  | 'private-vault';

export interface FeatureStep {
  stepNumber: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  tipEn: string;
  tipAr: string;
}

export interface FeatureGuide {
  id: FeaturePageId;
  index: string;
  shortTitleEn: string;
  shortTitleAr: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  categoryEn: string;
  categoryAr: string;
  readTimeEn: string;
  readTimeAr: string;
  coverImage: string;
  coverAltEn: string;
  coverAltAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  steps: FeatureStep[];
}

export const FEATURE_GUIDES: FeatureGuide[] = [
  {
    id: 'digital-album',
    index: '01',
    shortTitleEn: 'Digital Album',
    shortTitleAr: 'الألبوم الرقمي',
    titleEn: 'How to Create Your Digital Album',
    titleAr: 'كيف تنشئ ألبومك الرقمي العائلي',
    subtitleEn:
      'Turn scattered prints, scanned heirlooms, and phone photos into a timeless leather-bound digital album organized by family chapters and eras.',
    subtitleAr:
      'حوّل الصور الورقية المبعثرة ولقطات الهواتف إلى ألبوم رقمي فاخر منظم حسب المحطات والأجيال والمناسبات العائلية.',
    categoryEn: 'Archival Organization',
    categoryAr: 'تنظيم الأرشيف',
    readTimeEn: '4 Steps · Interactive Studio',
    readTimeAr: '٤ خطوات · تجربة تفاعلية',
    coverImage: '/assets/aistudio/IMG_2039_21a3db7e.jpeg',
    coverAltEn: 'Family gathered on Sadu cushions browsing a keepsake album together',
    coverAltAr: 'عائلة تتصفح ألبوم الذكريات معاً في المجلس العائلي',
    highlightsEn: [
      'Original 100% photo resolution with zero compression',
      'Organize chapters by decade, occasion, or branch of the family',
      'Attach bilingual Arabic & English captions, dates, and locations',
    ],
    highlightsAr: [
      'حفظ الصور بدقتها الأصلية ١٠٠٪ دون أي ضغط أو فقدان للجودة',
      'تنظيم الفصول حسب الحقبة الزمنية أو المناسبة أو فرع العائلة',
      'إضافة تعليقات وتواريخ ومواقع باللغتين العربية والإنجليزية',
    ],
    steps: [
      {
        stepNumber: '01',
        titleEn: 'Name Your Album & Choose an Era',
        titleAr: 'سمِّ الألبوم وحدّد الحقبة الزمنية',
        descEn:
          'Start with a clear title such as "Grandfather’s Majlis 1978" or "Eid Gatherings in Al Ain" and pick a cover material that reflects the mood of the collection.',
        descAr:
          'ابدأ بعنوان واضح مثل «مجلس الجد ١٩٧٨» أو «أعياد العين»، ثم اختر تصميم الغلاف المناسب لروح المجموعة.',
        tipEn: 'Grouping albums by occasion or decade makes it effortless for elders and grandchildren to browse.',
        tipAr: 'تنظيم الألبومات حسب المناسبة أو العقد يسهّل على الكبار والأحفاد تصفحها لاحقاً.',
      },
      {
        stepNumber: '02',
        titleEn: 'Upload Photos or Digitize Printed Keepsakes',
        titleAr: 'ارفع الصور أو رقمن الصور الورقية القديمة',
        descEn:
          'Add photos directly from your device or scan fragile physical prints. Every photo is stored at full archival resolution so handwritten dates and faces remain crisp.',
        descAr:
          'أضف الصور مباشرة من جهازك أو امسح الصور الورقية القديمة ضوئياً. تُحفظ كل صورة بدقتها الأصلية الكاملة.',
        tipEn: 'Photograph physical prints near soft window light to avoid glare before uploading.',
        tipAr: 'صوّر الصور الورقية قرب إضاءة نافذة ناعمة لتجنب الانعكاسات قبل رفعها.',
      },
      {
        stepNumber: '03',
        titleEn: 'Add Dates, Locations & Family Context',
        titleAr: 'وثّق التواريخ والأماكن وقصة كل لقطة',
        descEn:
          'Write down who appears in each photograph, where it was taken, and the story behind the smile before those details fade from memory.',
        descAr:
          'دوّن أسماء الأشخاص في كل صورة ومكان التقاطها والقصة التي رافقت اللحظة قبل أن تطويها السنوات.',
        tipEn: 'Even an approximate season like "Winter 1984" gives future generations a priceless anchor.',
        tipAr: 'حتى التواريخ التقريبية مثل «شتاء ١٩٨٤» تمنح الأجيال القادمة مرجعاً ثميناً.',
      },
      {
        stepNumber: '04',
        titleEn: 'Save to Your Vault & Pin Highlights',
        titleAr: 'احفظ الألبوم في الخزنة وثبّت أبرز اللحظات',
        descEn:
          'Publish the album inside your private family vault and optionally pin its cover photograph directly onto the shared Family Memory Wall.',
        descAr:
          'احفظ الألبوم داخل خزنة العائلة الخاصة، ويمكنك تثبيت أبرز صورة منه مباشرة على جدار الذكريات المشترك.',
        tipEn: 'You can return anytime to append newly discovered family photos to existing chapters.',
        tipAr: 'يمكنك العودة في أي وقت لإضافة صور عائلية جديدة تكتشفها لاحقاً إلى نفس الألبوم.',
      },
    ],
  },
  {
    id: 'family-sharing',
    index: '02',
    shortTitleEn: 'Family & Friends Sharing',
    shortTitleAr: 'المشاركة مع العائلة والأصدقاء',
    titleEn: 'How to Share Albums with Family & Friends',
    titleAr: 'كيف تشارك الألبومات مع العائلة والأصدقاء',
    subtitleEn:
      'Invite parents, grandparents, siblings, and trusted family friends into private circles with granular role permissions and zero public exposure.',
    subtitleAr:
      'ادعُ الوالدين والأجداد والإخوة والأصدقاء المقربين إلى دوائر خاصة بصلاحيات دقيقة وخصوصية تامة بعيداً عن النشر العام.',
    categoryEn: 'Private Circles',
    categoryAr: 'دوائر العائلة الخاصة',
    readTimeEn: '4 Steps · Invite Studio',
    readTimeAr: '٤ خطوات · أداة الدعوات',
    coverImage: '/assets/aistudio/IMG_1926_d399d8fc.jpeg',
    coverAltEn: 'Multigenerational Emirati family smiling together at golden hour',
    coverAltAr: 'أجيال العائلة الإماراتية تجتمع معاً في لحظة دافئة',
    highlightsEn: [
      'Private invite codes & expiring links — never indexed by search engines',
      'Assign Custodian, Contributor, or Viewer permissions per person',
      'Revoke access or disable downloads with a single click anytime',
    ],
    highlightsAr: [
      'رموز دعوة خاصة وروابط مؤقتة لا تظهر في محركات البحث مطلقاً',
      'تحديد دور كل عضو: أمين خزنة أو مساهم أو مشاهد فقط',
      'إمكانية سحب الصلاحية أو إيقاف التحميل بضغطة زر في أي لحظة',
    ],
    steps: [
      {
        stepNumber: '01',
        titleEn: 'Create a Dedicated Family or Friends Circle',
        titleAr: 'أنشئ دائرة خاصة للعائلة أو الأصدقاء',
        descEn:
          'Separate intimate household archives from broader friend gatherings by setting up dedicated circles such as "Al Mansoori Majlis" or "Childhood Friends".',
        descAr:
          'افصل أرشيف الأسرة الخاص عن تجمعات الأصدقاء عبر إنشاء دوائر مستقلة مثل «مجلس العائلة» أو «أصدقاء الطفولة».',
        tipEn: 'Each album can be shared with one specific circle while keeping other albums completely hidden.',
        tipAr: 'يمكن مشاركة كل ألبوم مع دائرة محددة فقط مع إبقاء بقية الألبومات مخفية تماماً.',
      },
      {
        stepNumber: '02',
        titleEn: 'Assign Clear Role Permissions',
        titleAr: 'اختر صلاحية مناسبة لكل عضو',
        descEn:
          'Grant Custodian rights to family stewards, Contributor rights to relatives adding photos and stories, or Viewer-only access to guests and friends.',
        descAr:
          'امنح صلاحية «أمين الخزنة» للمشرفين، و«مساهم» للأقارب المشاركين بالصور، و«مشاهد» للأصدقاء والضيوف.',
        tipEn: 'Elders can browse comfortably in Viewer mode without worrying about accidentally deleting anything.',
        tipAr: 'يتيح وضع المشاهدة للكبار التصفح بكل راحة دون القلق من حذف أي صورة بالخطأ.',
      },
      {
        stepNumber: '03',
        titleEn: 'Generate a Private Invite Code or Link',
        titleAr: 'أنشئ رمز دعوة خاصاً أو رابطاً مؤقتاً',
        descEn:
          'Send a private family code directly via message or in person at the Majlis. Links automatically expire and require confirmation before entry.',
        descAr:
          'أرسل رمز الدعوة السري مباشرة عبر رسالة خاصة أو في المجلس. تنتهي صلاحية الروابط تلقائياً بعد المدة المحددة.',
        tipEn: 'Refresh your family invite code after major gatherings to keep membership tightly curated.',
        tipAr: 'جدّد رمز الدعوة بعد المناسبات الكبيرة للحفاظ على خصوصية الدائرة.',
      },
      {
        stepNumber: '04',
        titleEn: 'Collect Stories & Manage Access Over Time',
        titleAr: 'اجمع الحكايات وراجع الأذونات بسهولة',
        descEn:
          'Relatives can contribute their own perspective on shared memories while you maintain full visibility over active members and download settings.',
        descAr:
          'يضيف أفراد العائلة تعليقاتهم وذكرياتهم حول كل صورة بينما تحتفظ أنت بالتحكم الكامل بقائمة الأعضاء والتحميل.',
        tipEn: 'Toggle original-file downloads off for view-only friend circles when sharing rare heirloom prints.',
        tipAr: 'يمكنك إيقاف خيار تحميل الملفات الأصلية لدوائر الأصدقاء عند مشاركة الصور النادرة.',
      },
    ],
  },
  {
    id: 'video-uploads',
    index: '03',
    shortTitleEn: 'Upload Your Videos',
    shortTitleAr: 'رفع فيديوهاتك الخاصة',
    titleEn: 'How to Upload & Preserve Your Own Videos',
    titleAr: 'كيف ترفع وتحفظ فيديوهاتك العائلية الخاصة',
    subtitleEn:
      'Upload wedding reels, Eid greetings, grandparents’ oral histories, and home videos with full sound clarity, pure viewing mode, and direct manual playback.',
    subtitleAr:
      'ارفع مقاطع الأعراس والعيد وحكايات الأجداد ومشاهد العائلة بجودة صوت أصلية، مع وضع المشاهدة النقي والتشغيل المباشر عند الضغط فقط.',
    categoryEn: 'Family Cinema',
    categoryAr: 'سينما العائلة',
    readTimeEn: '4 Steps · Video Uploader',
    readTimeAr: '٤ خطوات · أداة رفع الفيديو',
    coverImage: '/assets/aistudio/IMG_2035_e66e792a.jpeg',
    coverAltEn: 'Grandmother sharing oral stories with grandchildren in a warm family majlis',
    coverAltAr: 'الجدة تروي حكايات التراث لأحفادها في المجلس',
    highlightsEn: [
      'Supports MP4, MOV & WebM family recordings directly from your device',
      'Preserves authentic voices and ambient sound with zero unwanted autoplay',
      'Organize video reels with year tags, narrators, and chapter notes',
    ],
    highlightsAr: [
      'دعم مباشر لمقاطع MP4 وMOV وWebM المرفوعة من هاتفك أو حاسوبك',
      'الحفاظ على الصوت الأصلي بوضوح تام ودون تشغيل تلقائي مزعج',
      'تنظيم المقاطع حسب السنة والراوي وملاحظات كل فصل',
    ],
    steps: [
      {
        stepNumber: '01',
        titleEn: 'Choose a Video File From Your Device',
        titleAr: 'اختر مقطع الفيديو من جهازك',
        descEn:
          'Select any family recording—whether a short Eid clip from your phone or a digitized VHS tape from decades ago—using the private upload area.',
        descAr:
          'اختر أي تسجيل عائلي من جهازك، سواء كان مقطعاً قصيراً من الهاتف أو شريطاً قديماً مرقمناً عبر منطقة الرفع الخاصة.',
        tipEn: 'MP4 (H.264) plays smoothly across phones, tablets, and desktops for every member of the family.',
        tipAr: 'صيغة MP4 تعمل بسلاسة عالية على الهواتف والأجهزة اللوحية والحواسيب لجميع أفراد العائلة.',
      },
      {
        stepNumber: '02',
        titleEn: 'Add Film Title, Year & Narrator Notes',
        titleAr: 'أضف عنوان المقطع والسنة واسم الراوي',
        descEn:
          'Label the recording with the occasion, year, location, and who is speaking so younger generations immediately know whose voice they are hearing.',
        descAr:
          'سجّل المناسبة والسنة والمكان ومن يتحدث في المقطع ليعرف الأحفاد فوراً صاحب الصوت وتفاصيل الحدث.',
        tipEn: 'Recording a 60-second voice introduction from grandparents alongside old footage adds immense emotional depth.',
        tipAr: 'توثيق قصة قصيرة بصوت الجد أو الجدة مع المقطع يمنحه قيمة عاطفية لا تُقدّر بثمن.',
      },
      {
        stepNumber: '03',
        titleEn: 'Review With Manual Play, Pure View & Zoom',
        titleAr: 'عاين الفيديو بالتشغيل المباشر ووضع التكبير',
        descEn:
          'Videos inside Athr Thakra never start unexpectedly. Press play directly when ready, adjust original sound volume, or expand into full Zoom view.',
        descAr:
          'لا تبدأ الفيديوهات في «أثر ذكرى» تلقائياً أبداً؛ اضغط تشغيل متى شئت وتحكم بالصوت أو كبّر الشاشة بكل راحة.',
        tipEn: 'Pure View hides overlays so the whole family can watch together without distractions.',
        tipAr: 'وضع العرض النقي يخفي التفاصيل الجانبية لتستمتع العائلة بالمشاهدة الصافية.',
      },
      {
        stepNumber: '04',
        titleEn: 'Publish to Your Private Reel Collection',
        titleAr: 'احفظ المقطع في مكتبة أفلام العائلة',
        descEn:
          'Save the film into your family cinema library where invited relatives can watch it on demand and relive every laugh and voice.',
        descAr:
          'احفظ الفيلم في مكتبة العائلة ليتمكن الأقارب المدعوون من مشاهدته متى شاؤوا واستعادة دفء الأصوات والضحكات.',
        tipEn: 'Group related clips into seasonal reels like "Ramadan Nights" or "Desert Winters".',
        tipAr: 'اجمع المقاطع المتقاربة في قوائم موسمية مثل «ليالي رمضان» أو «رحلات البر».',
      },
    ],
  },
  {
    id: 'custom-walls',
    index: '04',
    shortTitleEn: 'Make Your Own Walls',
    shortTitleAr: 'تصميم جدران الذكريات',
    titleEn: 'How to Build & Customize Your Own Memory Walls',
    titleAr: 'كيف تصمّم وتبني جدران الذكريات الخاصة بك',
    subtitleEn:
      'Design visual corkboard and linen walls combining Polaroid photographs, handwritten sticky notes, Washi tape accents, and themed family collections.',
    subtitleAr:
      'صمّم لوحات ذكريات بصرية تجمع بين صور البولارويد والملاحظات المكتوبة بخط اليد وأشرطة الواشي في جدران مخصصة لكل مناسبة.',
    categoryEn: 'Visual Storytelling',
    categoryAr: 'السرد البصري',
    readTimeEn: '4 Steps · Wall Designer',
    readTimeAr: '٤ خطوات · مصمّم الجدار',
    coverImage: '/assets/images/memory_uae_fort_1794371487153.jpg',
    coverAltEn: 'Historic UAE fort framed as a family memory wall photograph',
    coverAltAr: 'صورة تراثية لقلعة إماراتية ضمن جدار ذكريات العائلة',
    highlightsEn: [
      'Create unlimited themed walls: Majlis, Childhood, Heritage, or Travels',
      'Mix Polaroid frames with handwritten notes and natural card angles',
      'Publish directly to the live Memory Wall on the main page',
    ],
    highlightsAr: [
      'أنشئ جدراناً غير محدودة: المجلس، الطفولة، التراث، أو الرحلات',
      'امزج صور البولارويد مع الملاحظات الخطية وزوايا التثبيت الطبيعية',
      'انشر بطاقتك مباشرة لتظهر فوراً في جدار الذكريات الرئيسي',
    ],
    steps: [
      {
        stepNumber: '01',
        titleEn: 'Pick a Wall Theme & Backdrop Texture',
        titleAr: 'اختر موضوع الجدار وخامة الخلفية',
        descEn:
          'Decide what story your wall tells—such as "Childhood Summers" or "Ancestral Homes"—and select a tactile backdrop like Warm Kraft, Linen, or Desert Sand.',
        descAr:
          'حدّد قصة الجدار مثل «صيف الطفولة» أو «بيوت الأجداد»، ثم اختر خلفية دافئة مثل الكرافت أو الكتان أو رمال الصحراء.',
        tipEn: 'Warm neutral textures keep vintage sepia and color photographs equally vibrant.',
        tipAr: 'الألوان الترابية الهادئة تُبرز جمال الصور القديمة والملونة على حد سواء.',
      },
      {
        stepNumber: '02',
        titleEn: 'Combine Polaroid Photos & Handwritten Notes',
        titleAr: 'امزج صور البولارويد بالملاحظات الخطية',
        descEn:
          'Balance visual photographs with short handwritten quotes, proverbs, or heartfelt dedications so the wall reads like a living family scrapbook.',
        descAr:
          'وازن بين الصور الفوتوغرافية والقصاصات الخطية التي تحمل الأمثال أو كلمات الأجداد ليبدو الجدار كدفتر عائلي حي.',
        tipEn: 'One handwritten note for every two or three photographs creates an airy, curated rhythm.',
        tipAr: 'وضع قصاصة خطية واحدة لكل صورتين أو ثلاث يمنح الجدار توازناً بصرياً أنيقاً.',
      },
      {
        stepNumber: '03',
        titleEn: 'Arrange Angles, Washi Tape & Categories',
        titleAr: 'نسّق الزوايا وأشرطة التثبيت والتصنيفات',
        descEn:
          'Give each Polaroid a gentle tilt and assign a filter category so relatives can filter the wall by Heritage, Majlis, Beach, or Notes in one tap.',
        descAr:
          'أضف ميلاناً لطيفاً لكل صورة واختر تصنيفها ليسهل على العائلة تصفية الجدار حسب التراث أو المجلس أو الشاطئ.',
        tipEn: 'Subtle tilts between -4° and +4° feel handcrafted without making captions hard to read.',
        tipAr: 'الميلان البسيط بين -٤ و+٤ درجات يمنح لمسة يدوية دافئة دون التأثير على وضوح القراءة.',
      },
      {
        stepNumber: '04',
        titleEn: 'Pin Live to Your Family Memory Wall',
        titleAr: 'ثبّت البطاقة مباشرة على الجدار الحي',
        descEn:
          'Once your layout feels right, publish directly to the live Memory Wall so every member of your circle can click, inspect, and cherish the story.',
        descAr:
          'عندما يكتمل التصميم، انشر البطاقة مباشرة في جدار الذكريات الحي ليشاهدها جميع أفراد العائلة ويتأملوا تفاصيلها.',
        tipEn: 'Use the interactive Wall Designer below to publish a real memory straight to your live wall right now.',
        tipAr: 'جرّب مصمّم الجدار التفاعلي بالأسفل لنشر ذكرى حقيقية فوراً على الجدار الرئيسي.',
      },
    ],
  },
  {
    id: 'private-vault',
    index: '05',
    shortTitleEn: 'Privacy & Legacy Vault',
    shortTitleAr: 'الخصوصية وخزنة الإرث',
    titleEn: 'How to Secure, Archive & Pass Down Your Legacy',
    titleAr: 'كيف تحمي أرشيفك وتورّثه بأمان للأجيال القادمة',
    subtitleEn:
      'Safeguard fragile documents, handwritten poetry, and family media inside an encrypted, ad-free sanctuary connected directly to our Privacy Charter.',
    subtitleAr:
      'احمِ الوثائق النادرة والقصائد المخطوطة وصور العائلة في خزنة مشفرة خالية من الإعلانات ومتصلة مباشرة بميثاق الخصوصية والأمان.',
    categoryEn: 'Security & Continuity',
    categoryAr: 'الأمان والاستمرارية',
    readTimeEn: '4 Steps · Vault Readiness',
    readTimeAr: '٤ خطوات · جاهزية الخزنة',
    coverImage: '/assets/aistudio/IMG_2036_55576b74.jpeg',
    coverAltEn: 'Hands holding a vintage family portrait above handwritten Arabic verse and archival passport',
    coverAltAr: 'أيدٍ تحتضن صورة عائلية قديمة فوق قصائد بخط اليد ووثائق سفر محفوظة',
    highlightsEn: [
      'AES-256 encrypted storage with zero ads and zero AI model training',
      'Designate trusted Family Custodians for generational continuity',
      'One-click lossless full archive export or permanent erasure anytime',
    ],
    highlightsAr: [
      'تشفير AES-256 تام دون أي إعلانات أو استخدام لتدريب الذكاء الاصطناعي',
      'تعيين أمناء خزنة موثوقين لضمان استمرارية الإرث عبر الأجيال',
      'تصدير كامل الأرشيف بالدقة الأصلية أو حذفه نهائياً في أي وقت',
    ],
    steps: [
      {
        stepNumber: '01',
        titleEn: 'Verify End-to-End Family Encryption',
        titleAr: 'تأكد من تفعيل التشفير العائلي التام',
        descEn:
          'Every photo, video, and document uploaded to Athr Thakra is encrypted before storage so only invited keyholders inside your circle can view it.',
        descAr:
          'تُشفر كل صورة وفيديو ووثيقة قبل حفظها بحيث لا يطّلع عليها إلا أصحاب المفاتيح المدعوون في دائرة عائلتك.',
        tipEn: 'Your family vault is strictly excluded from search engines, social feeds, and AI training pipelines.',
        tipAr: 'خزنتك العائلية مستبعدة تماماً من محركات البحث والمنصات العامة وتدريب نماذج الذكاء الاصطناعي.',
      },
      {
        stepNumber: '02',
        titleEn: 'Digitize Fragile Documents & Letters',
        titleAr: 'رقمن الوثائق والرسائل والمخطوطات النادرة',
        descEn:
          'Preserve old passports, handwritten poetry, marriage certificates, and creased studio prints alongside their family stories before paper deteriorates.',
        descAr:
          'احفظ جوازات السفر القديمة والأشعار المخطوطة والصور الورقية النادرة مع قصصها قبل أن يؤثر فيها الزمن.',
        tipEn: 'Store the original paper item in an acid-free sleeve after uploading its high-resolution digital copy.',
        tipAr: 'احتفظ بالأصل الورقي في حافظة خالية من الأحماض بعد حفظ نسخته الرقمية عالية الدقة.',
      },
      {
        stepNumber: '03',
        titleEn: 'Designate Trusted Family Custodians',
        titleAr: 'عيّن أمناء خزنة لاستمرارية الإرث',
        descEn:
          'Assign at least one secondary Custodian—such as a spouse, sibling, or eldest child—so your family archive always remains accessible across generations.',
        descAr:
          'عيّن أميناً ثانياً للخزنة من أفراد الأسرة لضمان بقاء الأرشيف متاحاً ومصوناً عبر الأجيال.',
        tipEn: 'Review custodian roles annually during family gatherings to keep governance current.',
        tipAr: 'راجع قائمة أمناء الخزنة سنوياً لضمان تحديث الصلاحيات باستمرار.',
      },
      {
        stepNumber: '04',
        titleEn: 'Keep Portable Full-Quality Backups',
        titleAr: 'احتفظ بحق التصدير الكامل بالدقة الأصلية',
        descEn:
          'You always own 100% of your memories. Download your complete structured archive with dates and captions whenever you wish, or review our full Privacy Charter.',
        descAr:
          'تبقى ملكية الذكريات لكم بنسبة ١٠٠٪؛ يمكنكم تصدير الأرشيف كاملاً بتواريخه وقصصه متى شئتم أو مراجعة ميثاق الخصوصية.',
        tipEn: 'Click below to inspect the official Privacy Charter & Security Policy or jump directly to the Privacy section.',
        tipAr: 'يمكنك أدناه فتح وثيقة الخصوصية الرسمية أو العودة مباشرة إلى قسم الخصوصية والأمان.',
      },
    ],
  },
];
