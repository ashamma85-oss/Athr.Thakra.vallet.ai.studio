import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Users,
  Video,
  LayoutGrid,
  ShieldCheck,
  Check,
  Upload,
  Copy,
  UserPlus,
  Trash2,
  Play,
  Pause,
  FileText,
  Download,
  Lock,
  Plus,
  BookmarkCheck,
  Bookmark,
  RotateCcw,
} from 'lucide-react';
import { FEATURE_GUIDES, FeaturePageId } from '../data/featureGuides';
import { MemoryItem } from './MemoryWallSection';
import { WashiTape } from './WashiTape';

interface FeatureDetailPageProps {
  featureId: FeaturePageId;
  isArabic: boolean;
  onSelectFeature: (id: FeaturePageId) => void;
  onBackToFeatures: () => void;
  onBackToPrivacy: () => void;
  onBackToMemoryWall: () => void;
  onAddMemory: (memory: MemoryItem) => void;
  onOpenPrivacyPolicy: () => void;
  memories?: MemoryItem[];
  savedMemoryIds?: string[];
  onDeleteMemories?: (ids: string[]) => void;
  onSaveMemories?: (ids: string[]) => void;
  onResetMemories?: () => void;
}

interface CircleMember {
  id: string;
  name: string;
  relation: string;
  role: 'custodian' | 'contributor' | 'viewer';
}

interface UploadedVideoItem {
  id: string;
  title: string;
  year: string;
  narrator: string;
  notes: string;
  src: string;
  isLocalUpload?: boolean;
}

const VERIFIED_PHOTOS = [
  {
    id: 'p1',
    url: '/assets/aistudio/IMG_2039_21a3db7e.jpeg',
    labelEn: 'Family Majlis Album',
    labelAr: 'ألبوم المجلس العائلي',
  },
  {
    id: 'p2',
    url: '/assets/aistudio/IMG_1926_d399d8fc.jpeg',
    labelEn: 'Three Generations',
    labelAr: 'ثلاثة أجيال معاً',
  },
  {
    id: 'p3',
    url: '/assets/aistudio/IMG_2035_e66e792a.jpeg',
    labelEn: 'Grandmother’s Stories',
    labelAr: 'حكايات الجدة',
  },
  {
    id: 'p4',
    url: '/assets/images/memory_uae_fort_1794371487153.jpg',
    labelEn: 'Al Jahili Heritage Fort',
    labelAr: 'قلعة الجاهلي التراثية',
  },
  {
    id: 'p5',
    url: '/assets/images/memory_kids_beach_1794371488098.jpg',
    labelEn: 'Jumeirah Beach Days',
    labelAr: 'أيام شاطئ جميرا',
  },
  {
    id: 'p6',
    url: '/assets/aistudio/IMG_2033_26cc2b17.jpeg',
    labelEn: 'Talli Heritage Craft',
    labelAr: 'حرفة التلي التراثية',
  },
];

const FEATURE_ICONS: Record<FeaturePageId, React.ComponentType<{ className?: string }>> = {
  'digital-album': BookOpen,
  'family-sharing': Users,
  'video-uploads': Video,
  'custom-walls': LayoutGrid,
  'private-vault': ShieldCheck,
};

export const FeatureDetailPage: React.FC<FeatureDetailPageProps> = ({
  featureId,
  isArabic,
  onSelectFeature,
  onBackToFeatures,
  onBackToPrivacy,
  onBackToMemoryWall,
  onAddMemory,
  onOpenPrivacyPolicy,
  memories = [],
  savedMemoryIds = [],
  onDeleteMemories,
  onSaveMemories,
  onResetMemories,
}) => {
  const currentIndex = FEATURE_GUIDES.findIndex((g) => g.id === featureId);
  const guide = FEATURE_GUIDES[currentIndex >= 0 ? currentIndex : 0];
  const prevGuide = currentIndex > 0 ? FEATURE_GUIDES[currentIndex - 1] : null;
  const nextGuide =
    currentIndex < FEATURE_GUIDES.length - 1 ? FEATURE_GUIDES[currentIndex + 1] : null;

  // --- Studio 01: Digital Album State ---
  const [albumTitle, setAlbumTitle] = useState(
    isArabic ? 'ألبوم اجتماعات العيد والمجلس' : 'Eid & Majlis Family Gatherings'
  );
  const [albumEra, setAlbumEra] = useState(isArabic ? '١٩٨٥ — ٢٠٢٦' : '1985 — 2026');
  const [albumLocation, setAlbumLocation] = useState(
    isArabic ? 'العين وأبوظبي، الإمارات' : 'Al Ain & Abu Dhabi, UAE'
  );
  const [albumCoverTone, setAlbumCoverTone] = useState<'walnut' | 'desert' | 'olive'>('walnut');
  const [albumPhotos, setAlbumPhotos] = useState<string[]>([
    '/assets/aistudio/IMG_2039_21a3db7e.jpeg',
    '/assets/aistudio/IMG_1926_d399d8fc.jpeg',
  ]);
  const [albumSavedNotice, setAlbumSavedNotice] = useState(false);

  // --- Studio 02: Family & Friends Sharing State ---
  const [circleName, setCircleName] = useState(
    isArabic ? 'دائرة مجلس العائلة الكبير' : 'Grand Family Majlis Circle'
  );
  const [allowDownloads, setAllowDownloads] = useState(true);
  const [inviteCode, setInviteCode] = useState('ATHR-7842-2026');
  const [copiedCode, setCopiedCode] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRelation, setNewMemberRelation] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<'custodian' | 'contributor' | 'viewer'>(
    'contributor'
  );
  const [members, setMembers] = useState<CircleMember[]>([
    {
      id: 'm1',
      name: isArabic ? 'الوالدة أم راشد' : 'Mother (Um Rashid)',
      relation: isArabic ? 'الأسرة' : 'Family',
      role: 'custodian',
    },
    {
      id: 'm2',
      name: isArabic ? 'العم سعيد' : 'Uncle Saeed',
      relation: isArabic ? 'الأقارب' : 'Relative',
      role: 'contributor',
    },
    {
      id: 'm3',
      name: isArabic ? 'مريم (صديقة العائلة)' : 'Mariam (Family Friend)',
      relation: isArabic ? 'صديقة مقربة' : 'Close Friend',
      role: 'viewer',
    },
  ]);

  // --- Studio 03: Personal Video Uploads State ---
  const [uploadedVideos, setUploadedVideos] = useState<UploadedVideoItem[]>([
    {
      id: 'vid-sample-1',
      title: isArabic ? 'حكاية أثر ذكرى — الفيلم التراثي الأول' : 'Athr Thakra — Heritage Reel I',
      year: '1988',
      narrator: isArabic ? 'أرشيف العائلة' : 'Family Archive',
      notes: isArabic
        ? 'مشاهد دافئة تجسّد ترابط الأجيال وتبادل الحكايات في المجلس.'
        : 'Warm footage capturing generations sharing keepsakes and stories together.',
      src: '/assets/aistudio/gemini_generated_video_5a71f123_aa475fef.mp4',
    },
    {
      id: 'vid-sample-2',
      title: isArabic ? 'ذاكرة البيت الكبير — الفيلم الثاني' : 'Memory of Home — Heritage Reel II',
      year: '1996',
      narrator: isArabic ? 'العائلة والأحفاد' : 'Family & Grandchildren',
      notes: isArabic
        ? 'توثيق لحظات الوفاء والاجتماع العائلي بروح إماراتية أصيلة.'
        : 'A timeless family keepsake reel documenting heritage gatherings.',
      src: '/assets/aistudio/gemini_generated_video_cfed6aaa_bb3837e6.mp4',
    },
  ]);
  const [activeVideoId, setActiveVideoId] = useState<string>('vid-sample-1');
  const [videoTitleInput, setVideoTitleInput] = useState('');
  const [videoYearInput, setVideoYearInput] = useState('2026');
  const [videoNarratorInput, setVideoNarratorInput] = useState('');
  const [videoNotesInput, setVideoNotesInput] = useState('');
  const [pendingVideoUrl, setPendingVideoUrl] = useState<string | null>(null);
  const [pendingVideoFileName, setPendingVideoFileName] = useState<string>('');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);

  // --- Studio 04: Custom Memory Wall Designer State ---
  const [wallTitle, setWallTitle] = useState(
    isArabic ? 'جدار ذكريات بيت الأجداد' : 'Grandparents’ Majlis Wall'
  );
  const [wallBackdrop, setWallBackdrop] = useState<'kraft' | 'linen' | 'sand'>('kraft');
  const [cardType, setCardType] = useState<'polaroid' | 'note'>('polaroid');
  const [wallPhotoUrl, setWallPhotoUrl] = useState(VERIFIED_PHOTOS[3].url);
  const [wallCardTitle, setWallCardTitle] = useState(
    isArabic ? 'عصر جميل في قلعة الجاهلي' : 'Golden Afternoon at Al Jahili Fort'
  );
  const [wallCardDate, setWallCardDate] = useState(isArabic ? 'شتاء ١٩٩١' : 'Winter 1991');
  const [wallNoteText, setWallNoteText] = useState(
    isArabic ? 'اجتماع الأحبة في المجلس لا يُنسى ♡' : 'Warm evenings in the Majlis ♡'
  );
  const [wallRotation, setWallRotation] = useState(-2);
  const [wallPublishedNotice, setWallPublishedNotice] = useState(false);
  const [selectedWallIds, setSelectedWallIds] = useState<string[]>([]);
  const [confirmWallDelete, setConfirmWallDelete] = useState(false);
  const [wallActionFeedback, setWallActionFeedback] = useState<string | null>(null);

  // --- Studio 05: Private Vault & Legacy Checklist State ---
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    encrypt: true,
    custodian: true,
    digitize: false,
    voices: false,
    backup: false,
  });

  // Reset video playback cleanly when switching feature pages or active video
  useEffect(() => {
    setIsVideoPlaying(false);
    if (previewVideoRef.current) {
      previewVideoRef.current.pause();
    }
  }, [featureId, activeVideoId]);

  const activeVideo =
    uploadedVideos.find((v) => v.id === activeVideoId) || uploadedVideos[0];

  const handleToggleAlbumPhoto = (url: string) => {
    setAlbumPhotos((prev) => {
      if (prev.includes(url)) {
        return prev.length > 1 ? prev.filter((item) => item !== url) : prev;
      }
      return [...prev.slice(-3), url];
    });
    setAlbumSavedNotice(false);
  };

  const handleUploadAlbumImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAlbumPhotos((prev) => [reader.result as string, ...prev.slice(0, 3)]);
        setAlbumSavedNotice(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePinAlbumToWall = () => {
    onAddMemory({
      id: `album-${Date.now()}`,
      type: 'polaroid',
      title: albumTitle.trim() || (isArabic ? 'ألبوم العائلة الرقمي' : 'Family Digital Album'),
      image: albumPhotos[0] || VERIFIED_PHOTOS[0].url,
      rotation: -2.2,
      tapeRotation: 3,
      date: albumEra,
      location: albumLocation,
      category: 'majlis',
      description: isArabic
        ? `ألبوم رقمي محفوظ بدقة كاملة يضم ${albumPhotos.length} صور عائلية موثقة ضمن خزنة أثر ذكرى.`
        : `A lossless digital album containing ${albumPhotos.length} curated family photographs preserved in Athr Thakra.`,
    });
    setAlbumSavedNotice(true);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    setMembers((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: newMemberName.trim(),
        relation:
          newMemberRelation.trim() || (isArabic ? 'فرد من العائلة' : 'Family Member'),
        role: newMemberRole,
      },
    ]);
    setNewMemberName('');
    setNewMemberRelation('');
  };

  const handleRegenerateCode = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    setInviteCode(`ATHR-${num}-2026`);
    setCopiedCode(false);
  };

  const handleCopyInvite = () => {
    const origin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : '';
    const text = origin ? `${origin}/#join-${inviteCode}` : `ATHR-${inviteCode}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2400);
  };

  const handleSelectLocalVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPendingVideoUrl(objectUrl);
    setPendingVideoFileName(file.name);
    if (!videoTitleInput.trim()) {
      setVideoTitleInput(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleSaveUploadedVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const src =
      pendingVideoUrl || '/assets/aistudio/gemini_generated_video_5a71f123_aa475fef.mp4';
    const newItem: UploadedVideoItem = {
      id: `vid-${Date.now()}`,
      title:
        videoTitleInput.trim() ||
        (isArabic ? 'مقطع عائلي جديد' : 'New Family Recording'),
      year: videoYearInput.trim() || '2026',
      narrator:
        videoNarratorInput.trim() ||
        (isArabic ? 'توثيق العائلة' : 'Family Narrator'),
      notes:
        videoNotesInput.trim() ||
        (isArabic
          ? 'مقطع محفوظ بجودة صوت أصلية داخل مكتبة أفلام العائلة.'
          : 'Saved with original sound inside your private family film library.'),
      src,
      isLocalUpload: Boolean(pendingVideoUrl),
    };
    setUploadedVideos((prev) => [newItem, ...prev]);
    setActiveVideoId(newItem.id);
    setVideoTitleInput('');
    setVideoNarratorInput('');
    setVideoNotesInput('');
    setPendingVideoUrl(null);
    setPendingVideoFileName('');
  };

  const handleTogglePreviewVideo = () => {
    const video = previewVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const handleUploadWallImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setWallPhotoUrl(reader.result);
        setWallPublishedNotice(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublishWallCard = () => {
    onAddMemory({
      id: `wall-${Date.now()}`,
      type: cardType,
      title: cardType === 'polaroid' ? wallCardTitle : undefined,
      noteText: cardType === 'note' ? wallNoteText : undefined,
      image: cardType === 'polaroid' ? wallPhotoUrl : undefined,
      rotation: wallRotation,
      tapeRotation: wallRotation >= 0 ? -4 : 4,
      date: wallCardDate,
      location: wallTitle,
      category: cardType === 'note' ? 'notes' : 'heritage',
      description: isArabic
        ? `نُشرت هذه البطاقة مباشرة من مصمّم جدران الذكريات ضمن لوحة «${wallTitle}».`
        : `Published directly from the Custom Memory Wall Designer under "${wallTitle}".`,
    });
    setWallPublishedNotice(true);
  };

  const handleToggleStudioWallSelect = (id: string) => {
    setConfirmWallDelete(false);
    setSelectedWallIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveSelectedWallCards = () => {
    if (selectedWallIds.length === 0) return;
    onSaveMemories?.(selectedWallIds);
    setWallActionFeedback(
      isArabic
        ? `تم حفظ ${selectedWallIds.length} من البطاقات المحددة في جدارك.`
        : `Saved ${selectedWallIds.length} selected ${selectedWallIds.length === 1 ? 'card' : 'cards'} to your wall.`
    );
    setConfirmWallDelete(false);
  };

  const handleDeleteSelectedWallCards = () => {
    if (selectedWallIds.length === 0) return;
    if (!confirmWallDelete) {
      setConfirmWallDelete(true);
      return;
    }
    const count = selectedWallIds.length;
    onDeleteMemories?.(selectedWallIds);
    setSelectedWallIds([]);
    setConfirmWallDelete(false);
    setWallActionFeedback(
      isArabic
        ? `تم حذف ${count} من البطاقات المحددة من الجدار.`
        : `Deleted ${count} selected ${count === 1 ? 'card' : 'cards'} from your wall.`
    );
  };

  const handleExportReadinessSummary = () => {
    const completedCount = Object.values(checklist).filter(Boolean).length;
    const content = isArabic
      ? [
          'ملخص جاهزية خزنة أثر ذكرى العائلية',
          '====================================',
          `نسبة الإنجاز: ${completedCount} من 5 خطوات`,
          '',
          `[${checklist.encrypt ? '✓' : ' '}] تفعيل التشفير التام AES-256`,
          `[${checklist.custodian ? '✓' : ' '}] تعيين أمين خزنة ثانٍ للعائلة`,
          `[${checklist.digitize ? '✓' : ' '}] رقمنة الوثائق والصور الورقية النادرة`,
          `[${checklist.voices ? '✓' : ' '}] توثيق الروايات الصوتية للأجداد`,
          `[${checklist.backup ? '✓' : ' '}] تصدير نسخة أرشيفية كاملة بالدقة الأصلية`,
        ].join('\n')
      : [
          'Athr Thakra — Family Vault Archival Readiness Summary',
          '=====================================================',
          `Completed Steps: ${completedCount} of 5`,
          '',
          `[${checklist.encrypt ? 'x' : ' '}] End-to-End AES-256 Family Encryption Active`,
          `[${checklist.custodian ? 'x' : ' '}] Secondary Family Custodian Designated`,
          `[${checklist.digitize ? 'x' : ' '}] Fragile Printed Photos & Documents Digitized`,
          `[${checklist.voices ? 'x' : ' '}] Elders' Oral Histories Recorded`,
          `[${checklist.backup ? 'x' : ' '}] Portable Full-Resolution Archive Exported`,
        ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = isArabic ? 'جاهزية-خزنة-أثر-ذكرى.txt' : 'athr-thakra-vault-readiness.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const coverBgClass =
    albumCoverTone === 'walnut'
      ? 'bg-[#3A2213] border-[#251409]'
      : albumCoverTone === 'desert'
      ? 'bg-[#8D6843] border-[#6E4F30]'
      : 'bg-[#46513C] border-[#313929]';

  const wallBackdropClass =
    wallBackdrop === 'kraft'
      ? 'bg-[#DFC9A4] border-[#C9AE82]'
      : wallBackdrop === 'linen'
      ? 'bg-[#F5EFE2] border-[#DFD2BA]'
      : 'bg-[#E9DAC1] border-[#D4C09E]';

  const completedVaultSteps = Object.values(checklist).filter(Boolean).length;

  const vaultChecklistItems = isArabic
    ? [
        {
          key: 'encrypt',
          title: 'تأكيد التشفير العائلي التام (AES-256)',
          desc: 'تُشفر جميع الصور ومقاطع الفيديو قبل التخزين ولا يراها إلا أعضاء الدائرة.',
        },
        {
          key: 'custodian',
          title: 'تعيين أمين خزنة ثانٍ من العائلة',
          desc: 'اختيار شخص موثوق لضمان استمرارية الإرث الرقمي عبر الأجيال.',
        },
        {
          key: 'digitize',
          title: 'رقمنة الصور الورقية والوثائق القديمة',
          desc: 'حفظ الجوازات القديمة والقصائد والصور المطبوعة قبل تأثرها بالزمن.',
        },
        {
          key: 'voices',
          title: 'إضافة تسجيلات صوتية أو فيديو للأجداد',
          desc: 'ربط الوجوه في الصور بأصواتهم الحقيقية وقصصهم الشفهية.',
        },
        {
          key: 'backup',
          title: 'الاحتفاظ بنسخة تصدير كاملة بالدقة الأصلية',
          desc: 'تنزيل أرشيف منظم يحتوي على الملفات والتواريخ والقصص في أي وقت.',
        },
      ]
    : [
        {
          key: 'encrypt',
          title: 'Confirm End-to-End Family Encryption (AES-256)',
          desc: 'All photographs and films are encrypted prior to storage for invited keyholders only.',
        },
        {
          key: 'custodian',
          title: 'Designate a Secondary Family Custodian',
          desc: 'Assign a trusted relative so your family archive remains accessible across generations.',
        },
        {
          key: 'digitize',
          title: 'Digitize Fragile Prints & Handwritten Letters',
          desc: 'Scan passports, studio portraits, and Arabic verse before physical paper fades.',
        },
        {
          key: 'voices',
          title: 'Pair Heirloom Photos With Elders’ Voices',
          desc: 'Attach spoken context or short video clips so future generations hear their stories.',
        },
        {
          key: 'backup',
          title: 'Keep a Portable Lossless Archive Export',
          desc: 'Export your complete archive with native media quality and captions anytime.',
        },
      ];

  const roleLabels: Record<'custodian' | 'contributor' | 'viewer', { en: string; ar: string }> = {
    custodian: { en: 'Custodian', ar: 'أمين الخزنة' },
    contributor: { en: 'Contributor', ar: 'مساهم' },
    viewer: { en: 'Viewer', ar: 'مشاهد فقط' },
  };

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#FBF8F2] text-[#3B2314]"
    >
      {/* Top Sub-Navigation Bar: Breadcrumb + 5 Feature Page Switcher */}
      <div className="bg-[#F4EBDC] border-b border-[#E2D4BD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <button
                type="button"
                onClick={onBackToFeatures}
                className="inline-flex items-center gap-1.5 font-semibold text-[#4A2E1B] hover:text-[#8C482A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isArabic ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  <ArrowLeft className="w-4 h-4" />
                )}
                <span>{isArabic ? 'العودة إلى جميع الميزات' : 'Back to All Features'}</span>
              </button>
              <span className="text-[#B59B78]" aria-hidden="true">
                /
              </span>
              <span className="text-[#7D5D3E] font-medium">
                {guide.index} · {isArabic ? guide.shortTitleAr : guide.shortTitleEn}
              </span>
            </div>

            <button
              type="button"
              onClick={onBackToPrivacy}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E4B2F] hover:text-[#3B2314] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C482A]" />
              <span>{isArabic ? 'صفحة الخصوصية والأمان' : 'Privacy & Security Page'}</span>
            </button>
          </div>

          {/* 5-Page Segmented Switcher */}
          <div
            role="tablist"
            aria-label={isArabic ? 'صفحات الميزات الخمس' : 'Five feature pages'}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FEATURE_GUIDES.map((item) => {
              const Icon = FEATURE_ICONS[item.id];
              const active = item.id === guide.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectFeature(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3B2314] text-[#FAF5EB] shadow-xs'
                      : 'bg-[#FAF7EE] text-[#5A3F2B] border border-[#DFD2BA] hover:bg-[#EFE4CF]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#E3C292]' : 'text-[#8C482A]'}`} />
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">{item.index}</span>
                  <span>{isArabic ? item.shortTitleAr : item.shortTitleEn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hero Split Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="text-xs sm:text-sm font-medium text-[#826347]">
              {isArabic
                ? `دليل الميزة ${guide.index} من ٠٥ · ${guide.categoryAr}`
                : `Feature Guide ${guide.index} of 05 · ${guide.categoryEn}`}
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#331C0E] leading-[1.16] text-balance ${
                isArabic ? 'font-arabic-serif' : 'font-serif'
              }`}
            >
              {isArabic ? guide.titleAr : guide.titleEn}
            </h1>

            <p className="text-base sm:text-lg text-[#5F4532] leading-relaxed">
              {isArabic ? guide.subtitleAr : guide.subtitleEn}
            </p>

            <ul className="space-y-2.5 pt-1 text-sm text-[#4A3220]">
              {(isArabic ? guide.highlightsAr : guide.highlightsEn).map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-md bg-[#EFE4CF] border border-[#DCCAB0] flex items-center justify-center shrink-0 text-[#8C482A]">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#DFD2BA] bg-[#E8D9C5]">
              <img
                src={guide.coverImage}
                alt={isArabic ? guide.coverAltAr : guide.coverAltEn}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24160C]/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-5 text-[#FAF5EB] text-xs sm:text-sm flex items-center justify-between gap-4">
                <span>{isArabic ? guide.coverAltAr : guide.coverAltEn}</span>
                <span className="font-mono text-xs text-[#EAD5B3] shrink-0 tabular-nums">
                  {guide.index} / 05
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Guide (4 Concrete Steps) */}
      <section className="bg-[#F5EEE3] border-y border-[#E6DAC6] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold text-[#8C482A] mb-2">
              {isArabic ? 'دليل الاستخدام خطوة بخطوة' : 'Step-by-Step Walkthrough'}
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-bold text-[#381F10] ${
                isArabic ? 'font-arabic-serif' : 'font-serif'
              }`}
            >
              {isArabic
                ? `كيف تبدأ في ٤ خطوات واضحة`
                : `How to Get Started in 4 Clear Steps`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {guide.steps.map((step) => (
              <article
                key={step.stepNumber}
                className="bg-[#FFFDF9] border border-[#E2D4BD] rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold text-[#8C482A] tabular-nums">
                      {isArabic ? `الخطوة ${step.stepNumber}` : `Step ${step.stepNumber}`}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#EDE3D3]" />
                  </div>
                  <h3
                    className={`text-lg sm:text-xl font-bold text-[#381F10] mb-2 ${
                      isArabic ? 'font-arabic-serif' : 'font-serif'
                    }`}
                  >
                    {isArabic ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-sm text-[#5F4532] leading-relaxed">
                    {isArabic ? step.descAr : step.descEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0E7D8] text-xs text-[#7A5B3E] leading-relaxed">
                  <span className="font-semibold text-[#4A2E1B]">
                    {isArabic ? 'نصيحة عملية: ' : 'Tip: '}
                  </span>
                  {isArabic ? step.tipAr : step.tipEn}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Hands-On Studio tailored to the active feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="mb-8">
          <div className="text-xs font-semibold text-[#8C482A] mb-1.5">
            {isArabic ? 'مساحة تطبيق عملي مباشر' : 'Interactive Hands-On Studio'}
          </div>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#381F10] ${
              isArabic ? 'font-arabic-serif' : 'font-serif'
            }`}
          >
            {guide.id === 'digital-album' &&
              (isArabic ? 'جرّب إنشاء ألبومك الرقمي الآن' : 'Build a Sample Digital Album Now')}
            {guide.id === 'family-sharing' &&
              (isArabic
                ? 'جرّب إعداد دائرة العائلة ورمز الدعوة'
                : 'Configure Your Private Circle & Invite Code')}
            {guide.id === 'video-uploads' &&
              (isArabic
                ? 'ارفع مقطع فيديو خاصاً بك وعاينه الآن'
                : 'Upload & Preview Your Own Family Video')}
            {guide.id === 'custom-walls' &&
              (isArabic
                ? 'صمّم بطاقة وانشرها على جدار الذكريات الحي'
                : 'Design a Card & Pin It to the Live Memory Wall')}
            {guide.id === 'private-vault' &&
              (isArabic
                ? 'قائمة جاهزية خزنة العائلة والأرشفة الآمنة'
                : 'Family Vault Readiness & Export Studio')}
          </h2>
        </div>

        {/* STUDIO 01: DIGITAL ALBUM CREATOR */}
        {guide.id === 'digital-album' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                  {isArabic ? 'عنوان الألبوم الرقمي' : 'Digital Album Title'}
                </label>
                <input
                  type="text"
                  value={albumTitle}
                  onChange={(e) => {
                    setAlbumTitle(e.target.value);
                    setAlbumSavedNotice(false);
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'الحقبة / السنوات' : 'Era / Years'}
                  </label>
                  <input
                    type="text"
                    value={albumEra}
                    onChange={(e) => setAlbumEra(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'الموقع' : 'Location'}
                  </label>
                  <input
                    type="text"
                    value={albumLocation}
                    onChange={(e) => setAlbumLocation(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-[#4A2E1B] mb-2">
                  {isArabic ? 'لون غلاف الألبوم الجلدي' : 'Leather Cover Finish'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'walnut', en: 'Classic Walnut', ar: 'جوزي تراثي' },
                      { id: 'desert', en: 'Desert Ochre', ar: 'رملي دافئ' },
                      { id: 'olive', en: 'Oasis Olive', ar: 'زيتوني هادئ' },
                    ] as const
                  ).map((tone) => (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => setAlbumCoverTone(tone.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        albumCoverTone === tone.id
                          ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                          : 'bg-[#FAF7EE] text-[#5A3F2B] border-[#D8C7AA] hover:bg-[#EFE4CF]'
                      }`}
                    >
                      {isArabic ? tone.ar : tone.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#4A2E1B]">
                    {isArabic
                      ? 'اختر صور الصفحات (أو ارفع من جهازك)'
                      : 'Choose Spread Photos (or Upload From Device)'}
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EFE4CF] hover:bg-[#E4D4B7] text-[#3B2314] text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5 text-[#8C482A]" />
                    <span>{isArabic ? 'رفع صورة' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadAlbumImage}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {VERIFIED_PHOTOS.map((photo) => {
                    const selected = albumPhotos.includes(photo.url);
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => handleToggleAlbumPhoto(photo.url)}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? 'border-[#8C482A] ring-2 ring-[#C8A261]'
                            : 'border-[#DFD2BA] opacity-75 hover:opacity-100'
                        }`}
                        title={isArabic ? photo.labelAr : photo.labelEn}
                      >
                        <img
                          src={photo.url}
                          alt={isArabic ? photo.labelAr : photo.labelEn}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {selected && (
                          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#8C482A] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePinAlbumToWall}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#E3C292]" />
                  <span>
                    {isArabic
                      ? 'حفظ الألبوم وتثبيت غلافه في الجدار'
                      : 'Save Album & Pin Cover to Memory Wall'}
                  </span>
                </button>
                {albumSavedNotice && (
                  <button
                    type="button"
                    onClick={onBackToMemoryWall}
                    className="text-xs sm:text-sm font-semibold text-[#8C482A] underline underline-offset-4 cursor-pointer"
                  >
                    {isArabic
                      ? 'تم الحفظ! انتقل إلى جدار الذكريات ←'
                      : 'Saved! View on Live Memory Wall →'}
                  </button>
                )}
              </div>
            </div>

            {/* Live Open Leather Album Preview */}
            <div className="lg:col-span-6">
              <div
                className={`relative p-3 sm:p-4 rounded-xl border shadow-[0_18px_40px_rgba(45,24,12,0.22)] ${coverBgClass}`}
              >
                <div className="absolute left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 bg-gradient-to-r from-black/35 via-white/10 to-black/35 z-10" />
                <div className="grid grid-cols-1 sm:grid-cols-2 bg-[#F6EFE2] rounded-md overflow-hidden border border-[#D8CBB3]">
                  {/* Left Page */}
                  <div className="p-5 sm:p-6 bg-gradient-to-r from-[#EDE3D2] to-[#FAF5E9] border-b sm:border-b-0 sm:border-e border-[#D9CBB2] flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-mono text-[#8C482A] tabular-nums">
                        {albumEra}
                      </div>
                      <h3
                        className={`mt-1 text-xl font-bold text-[#381F10] ${
                          isArabic ? 'font-arabic-serif' : 'font-serif'
                        }`}
                      >
                        {albumTitle}
                      </h3>
                      <p className="text-xs text-[#7A5B3E] mt-1">{albumLocation}</p>
                    </div>
                    <div className="aspect-[4/3] rounded-sm p-1.5 bg-[#FAF7EE] border border-[#D9CCB4] shadow-xs overflow-hidden">
                      <img
                        src={albumPhotos[0] || VERIFIED_PHOTOS[0].url}
                        alt={albumTitle}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Right Page */}
                  <div className="p-5 sm:p-6 bg-gradient-to-l from-[#EDE3D2] to-[#FAF5E9] flex flex-col justify-between gap-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      {(albumPhotos.length > 1
                        ? albumPhotos.slice(0, 4)
                        : [albumPhotos[0], VERIFIED_PHOTOS[1].url]
                      ).map((src, i) => (
                        <div
                          key={i}
                          className="aspect-[4/3] rounded-sm p-1 bg-[#FAF7EE] border border-[#D9CCB4] overflow-hidden"
                        >
                          <img
                            src={src}
                            alt={`${albumTitle} ${i + 1}`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-[#DFD2BA] flex items-center justify-between text-[11px] text-[#7A5B3E] tabular-nums">
                      <span>
                        {isArabic
                          ? `${albumPhotos.length} صور محفوظة بالدقة الكاملة`
                          : `${albumPhotos.length} full-resolution photos`}
                      </span>
                      <span>{isArabic ? 'أرشيف خاص' : 'Private Vault'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STUDIO 02: FAMILY & FRIENDS SHARING */}
        {guide.id === 'family-sharing' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                  {isArabic ? 'اسم دائرة العائلة أو الأصدقاء' : 'Private Circle Name'}
                </label>
                <input
                  type="text"
                  value={circleName}
                  onChange={(e) => setCircleName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                />
              </div>

              <form onSubmit={handleAddMember} className="space-y-3 pt-2 border-t border-[#EFE5D5]">
                <div className="text-xs font-bold text-[#4A2E1B]">
                  {isArabic ? 'إضافة فرد من العائلة أو صديق' : 'Invite Family Member or Friend'}
                </div>
                <input
                  type="text"
                  required
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder={isArabic ? 'الاسم (مثال: الخالة حصة)' : 'Name (e.g., Aunt Hessa)'}
                  className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newMemberRelation}
                    onChange={(e) => setNewMemberRelation(e.target.value)}
                    placeholder={isArabic ? 'صلة القرابة' : 'Relationship'}
                    className="w-full px-3 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                  <select
                    value={newMemberRole}
                    onChange={(e) =>
                      setNewMemberRole(e.target.value as 'custodian' | 'contributor' | 'viewer')
                    }
                    className="w-full px-3 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  >
                    <option value="custodian">{isArabic ? 'أمين الخزنة' : 'Custodian'}</option>
                    <option value="contributor">{isArabic ? 'مساهم' : 'Contributor'}</option>
                    <option value="viewer">{isArabic ? 'مشاهد فقط' : 'Viewer Only'}</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-[#E3C292]" />
                  <span>{isArabic ? 'إضافة إلى الدائرة الخاصة' : 'Add to Private Circle'}</span>
                </button>
              </form>

              {/* Invite Code Box */}
              <div className="pt-4 border-t border-[#EFE5D5] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#4A2E1B]">
                    {isArabic ? 'رمز الدعوة السري للدائرة' : 'Private Circle Invite Code'}
                  </span>
                  <button
                    type="button"
                    onClick={handleRegenerateCode}
                    className="text-[#8C482A] font-semibold hover:underline cursor-pointer"
                  >
                    {isArabic ? 'توليد رمز جديد' : 'Regenerate'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F5EEE3] border border-[#DFD2BA] rounded-lg">
                  <code className="font-mono text-sm font-bold text-[#381F10] tracking-wider tabular-nums">
                    {inviteCode}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFDF9] hover:bg-[#EFE4CF] border border-[#D8C7AA] rounded-md text-xs font-semibold text-[#3B2314] cursor-pointer transition-colors"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8C482A]" />
                        <span>{isArabic ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8C482A]" />
                        <span>{isArabic ? 'نسخ الرابط' : 'Copy Link'}</span>
                      </>
                    )}
                  </button>
                </div>

                <label className="flex items-center justify-between gap-3 pt-1 text-xs text-[#5F4532] cursor-pointer">
                  <span>
                    {isArabic
                      ? 'السماح لأعضاء الدائرة بتحميل الصور بدقتها الأصلية'
                      : 'Allow invited members to download full-resolution originals'}
                  </span>
                  <input
                    type="checkbox"
                    checked={allowDownloads}
                    onChange={(e) => setAllowDownloads(e.target.checked)}
                    className="w-4 h-4 accent-[#8C482A]"
                  />
                </label>
              </div>
            </div>

            {/* Active Members & Permissions Table */}
            <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFE5D5]">
                <div>
                  <h3
                    className={`text-xl font-bold text-[#381F10] ${
                      isArabic ? 'font-arabic-serif' : 'font-serif'
                    }`}
                  >
                    {circleName}
                  </h3>
                  <p className="text-xs text-[#7A5B3E] mt-0.5 tabular-nums">
                    {isArabic
                      ? `${members.length} أعضاء مدعوون · ${allowDownloads ? 'التحميل مفعل' : 'عرض فقط دون تحميل'}`
                      : `${members.length} invited members · ${allowDownloads ? 'Originals downloadable' : 'View-only mode'}`}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#8C482A] inline-flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'دعوات خاصة فقط' : 'Invite-Only Access'}</span>
                </span>
              </div>

              <div className="divide-y divide-[#F0E7D8] mt-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#381F10]">{member.name}</div>
                      <div className="text-xs text-[#7A5B3E]">
                        {member.relation} ·{' '}
                        {isArabic ? roleLabels[member.role].ar : roleLabels[member.role].en}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={member.role}
                        onChange={(e) => {
                          const role = e.target.value as 'custodian' | 'contributor' | 'viewer';
                          setMembers((prev) =>
                            prev.map((m) => (m.id === member.id ? { ...m, role } : m))
                          );
                        }}
                        aria-label={isArabic ? 'تغيير الصلاحية' : 'Change role'}
                        className="px-2.5 py-1.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-md text-xs font-semibold text-[#3B2314]"
                      >
                        <option value="custodian">{isArabic ? 'أمين الخزنة' : 'Custodian'}</option>
                        <option value="contributor">{isArabic ? 'مساهم' : 'Contributor'}</option>
                        <option value="viewer">{isArabic ? 'مشاهد فقط' : 'Viewer'}</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setMembers((prev) => prev.filter((m) => m.id !== member.id))
                        }
                        className="p-1.5 text-[#7A5B3E] hover:text-[#8C482A] hover:bg-[#F5EEE3] rounded-md transition-colors cursor-pointer"
                        title={isArabic ? 'إزالة العضو' : 'Revoke access'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STUDIO 03: PERSONAL VIDEO UPLOADS */}
        {guide.id === 'video-uploads' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveUploadedVideo}
              className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-4"
            >
              <div>
                <div className="text-xs font-bold text-[#4A2E1B] mb-2">
                  {isArabic ? '١. اختر ملف فيديو من جهازك' : '1. Choose a Video File From Your Device'}
                </div>
                <label className="flex flex-col items-center justify-center gap-2 p-5 border border-dashed border-[#C5AF89] bg-[#FAF7EE] hover:bg-[#F3E9D8] rounded-xl text-center cursor-pointer transition-colors">
                  <Upload className="w-5 h-5 text-[#8C482A]" />
                  <span className="text-xs sm:text-sm font-semibold text-[#3B2314]">
                    {pendingVideoFileName ||
                      (isArabic
                        ? 'اضغط لاختيار ملف فيديو (MP4, MOV, WebM)'
                        : 'Click to select a video file (MP4, MOV, WebM)')}
                  </span>
                  <span className="text-[11px] text-[#7A5B3E]">
                    {isArabic
                      ? 'يبقى الفيديو محلياً وخاصاً ولا يعمل تلقائياً إلا عند الضغط'
                      : 'Plays only when you press play directly — zero autoplay'}
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleSelectLocalVideo}
                    className="sr-only"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                  {isArabic ? '٢. عنوان الفيديو' : '2. Video Title'}
                </label>
                <input
                  type="text"
                  required
                  value={videoTitleInput}
                  onChange={(e) => setVideoTitleInput(e.target.value)}
                  placeholder={
                    isArabic ? 'مثال: صباح العيد في بيت الجد' : 'e.g., Eid Morning at Grandfather’s'
                  }
                  className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'السنة' : 'Year'}
                  </label>
                  <input
                    type="text"
                    value={videoYearInput}
                    onChange={(e) => setVideoYearInput(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'الراوي / المصوّر' : 'Narrator'}
                  </label>
                  <input
                    type="text"
                    value={videoNarratorInput}
                    onChange={(e) => setVideoNarratorInput(e.target.value)}
                    placeholder={isArabic ? 'مثال: الوالد' : 'e.g., Father'}
                    className="w-full px-3 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                  {isArabic ? 'قصة المقطع وملاحظاتك' : 'Story & Chapter Notes'}
                </label>
                <textarea
                  rows={2}
                  value={videoNotesInput}
                  onChange={(e) => setVideoNotesInput(e.target.value)}
                  placeholder={
                    isArabic
                      ? 'اكتب تفاصيل اللحظة ومن يظهر في الفيديو...'
                      : 'Describe who appears in this film and why the moment matters...'
                  }
                  className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4 text-[#E3C292]" />
                <span>{isArabic ? 'إضافة إلى مكتبة فيديوهات العائلة' : 'Add to Family Video Library'}</span>
              </button>
            </form>

            {/* Manual-Play Video Preview Deck & Reel List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-[#23140B] rounded-xl overflow-hidden border border-[#472D1C]">
                <div className="relative aspect-video bg-black">
                  <video
                    ref={previewVideoRef}
                    key={activeVideo.src}
                    src={activeVideo.src}
                    preload="metadata"
                    playsInline
                    onEnded={() => setIsVideoPlaying(false)}
                    onPause={() => setIsVideoPlaying(false)}
                    onPlay={() => setIsVideoPlaying(true)}
                    className="w-full h-full object-contain"
                  />
                  {!isVideoPlaying && (
                    <button
                      type="button"
                      onClick={handleTogglePreviewVideo}
                      className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
                      aria-label={isArabic ? 'تشغيل الفيديو' : 'Play video'}
                    >
                      <span className="w-16 h-16 rounded-full bg-[#3B2314]/90 border border-[#E3C292]/70 text-[#FAF5EB] flex items-center justify-center shadow-lg">
                        <Play className="w-7 h-7 fill-current ms-0.5" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-[#FAF5EB]">
                  <div>
                    <div className="text-sm font-bold">{activeVideo.title}</div>
                    <div className="text-xs text-[#D5BE9D] tabular-nums">
                      {activeVideo.year} · {activeVideo.narrator}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleTogglePreviewVideo}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#4A2E1B] hover:bg-[#5E3B23] text-[#FAF5EB] text-xs font-semibold rounded-lg border border-[#7D573B] transition-colors cursor-pointer"
                  >
                    {isVideoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>{isArabic ? 'إيقاف مؤقت' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>{isArabic ? 'تشغيل بالصوت الأصلي' : 'Play With Original Sound'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Saved Video Reels */}
              <div className="bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-4">
                <div className="text-xs font-bold text-[#7A5B3E] mb-3 tabular-nums">
                  {isArabic
                    ? `مكتبة أفلامك (${uploadedVideos.length})`
                    : `Your Family Film Library (${uploadedVideos.length})`}
                </div>
                <div className="space-y-2">
                  {uploadedVideos.map((vid) => {
                    const selected = vid.id === activeVideo.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setActiveVideoId(vid.id)}
                        className={`w-full text-start px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          selected
                            ? 'bg-[#F5EEE3] border-[#8C482A] text-[#381F10]'
                            : 'bg-[#FAF7EE] border-[#E8DEC9] text-[#5F4532] hover:bg-[#F5EEE3]'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold">{vid.title}</div>
                          <div className="text-xs text-[#7A5B3E] mt-0.5">{vid.notes}</div>
                        </div>
                        <span className="font-mono text-xs text-[#8C482A] shrink-0 tabular-nums">
                          {vid.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STUDIO 04: CUSTOM MEMORY WALL DESIGNER */}
        {guide.id === 'custom-walls' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'اسم جدارك الخاص' : 'Custom Wall Name'}
                  </label>
                  <input
                    type="text"
                    value={wallTitle}
                    onChange={(e) => setWallTitle(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'خامة خلفية الجدار' : 'Board Backdrop'}
                  </label>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { id: 'kraft', en: 'Kraft', ar: 'كرافت' },
                        { id: 'linen', en: 'Linen', ar: 'كتان' },
                        { id: 'sand', en: 'Sand', ar: 'رملي' },
                      ] as const
                    ).map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => setWallBackdrop(bg.id)}
                        className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                          wallBackdrop === bg.id
                            ? 'bg-[#3B2314] text-[#FAF5EB] border-[#3B2314]'
                            : 'bg-[#FAF7EE] text-[#5A3F2B] border-[#D8C7AA]'
                        }`}
                      >
                        {isArabic ? bg.ar : bg.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCardType('polaroid')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                    cardType === 'polaroid'
                      ? 'bg-[#EFE4CF] border-[#8C482A] text-[#381F10]'
                      : 'bg-[#FAF7EE] border-[#DFD2BA] text-[#6E4B2F]'
                  }`}
                >
                  {isArabic ? 'بطاقة بولارويد بالصورة' : 'Polaroid Photo Card'}
                </button>
                <button
                  type="button"
                  onClick={() => setCardType('note')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                    cardType === 'note'
                      ? 'bg-[#EFE4CF] border-[#8C482A] text-[#381F10]'
                      : 'bg-[#FAF7EE] border-[#DFD2BA] text-[#6E4B2F]'
                  }`}
                >
                  {isArabic ? 'قصاصة مكتوبة بخط اليد' : 'Handwritten Note'}
                </button>
              </div>

              {cardType === 'polaroid' ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#4A2E1B]">
                        {isArabic ? 'اختر صورة أو ارفع صورتك' : 'Select or Upload Photo'}
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFE4CF] hover:bg-[#E4D4B7] text-[#3B2314] text-xs font-semibold rounded-md cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-[#8C482A]" />
                        <span>{isArabic ? 'رفع من جهازك' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleUploadWallImage}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                      {VERIFIED_PHOTOS.map((photo) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setWallPhotoUrl(photo.url)}
                          className={`aspect-square rounded-md overflow-hidden border-2 cursor-pointer ${
                            wallPhotoUrl === photo.url
                              ? 'border-[#8C482A]'
                              : 'border-[#DFD2BA] opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={photo.url}
                            alt={isArabic ? photo.labelAr : photo.labelEn}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={wallCardTitle}
                      onChange={(e) => {
                        setWallCardTitle(e.target.value);
                        setWallPublishedNotice(false);
                      }}
                      placeholder={isArabic ? 'عنوان البطاقة' : 'Card caption'}
                      className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314]"
                    />
                    <input
                      type="text"
                      value={wallCardDate}
                      onChange={(e) => setWallCardDate(e.target.value)}
                      placeholder={isArabic ? 'التاريخ' : 'Year / Season'}
                      className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-sm text-[#3B2314]"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-[#4A2E1B] mb-1.5">
                    {isArabic ? 'نص القصاصة الخطية' : 'Handwritten Note Text'}
                  </label>
                  <textarea
                    rows={3}
                    value={wallNoteText}
                    onChange={(e) => {
                      setWallNoteText(e.target.value);
                      setWallPublishedNotice(false);
                    }}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D8C7AA] rounded-lg text-lg font-arabic-script text-[#3B2314]"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between text-xs text-[#5F4532] mb-1">
                  <span className="font-bold text-[#4A2E1B]">
                    {isArabic ? 'زاوية ميلان البطاقة' : 'Card Tilt Angle'}
                  </span>
                  <span className="font-mono tabular-nums">{wallRotation}°</span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={1}
                  value={wallRotation}
                  onChange={(e) => setWallRotation(Number(e.target.value))}
                  className="w-full accent-[#8C482A]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePublishWallCard}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#E3C292]" />
                  <span>
                    {isArabic
                      ? 'نشر البطاقة على جدار الذكريات الحي'
                      : 'Publish to Live Memory Wall'}
                  </span>
                </button>
                {wallPublishedNotice && (
                  <button
                    type="button"
                    onClick={onBackToMemoryWall}
                    className="text-xs sm:text-sm font-semibold text-[#8C482A] underline underline-offset-4 cursor-pointer"
                  >
                    {isArabic
                      ? 'تم النشر! شاهدها في الجدار الآن ←'
                      : 'Published! Jump to Memory Wall →'}
                  </button>
                )}
              </div>
            </div>

            {/* Live Mini Wall Canvas */}
            <div className="lg:col-span-6">
              <div className={`rounded-xl border p-6 sm:p-8 ${wallBackdropClass}`}>
                <div className="flex items-center justify-between text-xs text-[#5A3F2B] mb-6">
                  <span className="font-bold">{wallTitle}</span>
                  <span>{isArabic ? 'معاينة الجدار المباشرة' : 'Live Board Preview'}</span>
                </div>

                <div className="flex justify-center py-4">
                  <div
                    className="relative transition-transform duration-200"
                    style={{ transform: `rotate(${wallRotation}deg)` }}
                  >
                    <WashiTape
                      className="-top-3 left-1/2 -translate-x-1/2"
                      rotation={wallRotation >= 0 ? -4 : 4}
                      width="w-24"
                      height="h-6"
                    />
                    {cardType === 'polaroid' ? (
                      <div className="polaroid-frame p-3 pb-6 w-64 sm:w-72 rounded-[2px]">
                        <div className="aspect-[4/3] overflow-hidden bg-[#2D1B0F]">
                          <img
                            src={wallPhotoUrl}
                            alt={wallCardTitle}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="mt-3 text-center">
                          <div
                            className={`text-base font-bold text-[#381F10] ${
                              isArabic ? 'font-arabic-serif' : 'font-serif'
                            }`}
                          >
                            {wallCardTitle}
                          </div>
                          <div className="text-xs text-[#7A5B3E] mt-0.5">{wallCardDate}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-64 sm:w-72 bg-[#FAF2DD] border border-[#DECBA6] p-7 shadow-md text-center">
                        <p className="font-arabic-script text-2xl sm:text-3xl text-[#3B2314] leading-relaxed">
                          {wallNoteText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Manage Existing Cards on Your Live Memory Wall (Select -> Save / Delete) */}
            <div className="lg:col-span-12 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFE5D5]">
                <div>
                  <h3
                    className={`text-lg font-bold text-[#381F10] ${
                      isArabic ? 'font-arabic-serif' : 'font-serif'
                    }`}
                  >
                    {isArabic
                      ? `إدارة بطاقات جدارك الحالية (${memories.length})`
                      : `Manage Cards on Your Live Wall (${memories.length})`}
                  </h3>
                  <p className="text-xs text-[#6E4B2F] mt-0.5">
                    {isArabic
                      ? 'اضغط على أي بطاقة لتحديدها، ثم احفظ المحدد أو احذفه مباشرة.'
                      : 'Select any wall card below to Save or Delete it from your live memory wall.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {memories.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmWallDelete(false);
                        setSelectedWallIds(
                          selectedWallIds.length === memories.length
                            ? []
                            : memories.map((m) => m.id)
                        );
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF7EE] hover:bg-[#EFE4CF] text-[#4A2E1B] border border-[#D8C7AA] cursor-pointer transition-colors"
                    >
                      {selectedWallIds.length === memories.length
                        ? isArabic
                          ? 'إلغاء تحديد الكل'
                          : 'Deselect All'
                        : isArabic
                        ? 'تحديد الكل'
                        : 'Select All'}
                    </button>
                  )}

                  {selectedWallIds.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={handleSaveSelectedWallCards}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#C8A261] hover:bg-[#D5B072] text-[#2A160A] cursor-pointer transition-colors"
                      >
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        <span>
                          {isArabic
                            ? `حفظ المحدد (${selectedWallIds.length})`
                            : `Save Selected (${selectedWallIds.length})`}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDeleteSelectedWallCards}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                          confirmWallDelete
                            ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white'
                            : 'bg-[#FBECE9] hover:bg-[#F5D8D2] text-[#8E2420] border border-[#E2B4AC]'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>
                          {confirmWallDelete
                            ? isArabic
                              ? `تأكيد حذف (${selectedWallIds.length})`
                              : `Confirm Delete (${selectedWallIds.length})`
                            : isArabic
                            ? `حذف المحدد (${selectedWallIds.length})`
                            : `Delete Selected (${selectedWallIds.length})`}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {wallActionFeedback && (
                <div className="px-3.5 py-2 rounded-lg bg-[#F5EEE3] border border-[#D4BC96] text-xs font-semibold text-[#3B2314] flex items-center justify-between gap-2">
                  <span>{wallActionFeedback}</span>
                  <button
                    type="button"
                    onClick={() => setWallActionFeedback(null)}
                    className="text-[#8C482A] hover:underline cursor-pointer"
                  >
                    {isArabic ? 'إخفاء' : 'Dismiss'}
                  </button>
                </div>
              )}

              {memories.length === 0 ? (
                <div className="py-8 text-center space-y-3">
                  <p className="text-sm text-[#6E4B2F]">
                    {isArabic
                      ? 'لا توجد بطاقات حالياً على جدار الذكريات.'
                      : 'There are currently no cards on your memory wall.'}
                  </p>
                  {onResetMemories && (
                    <button
                      type="button"
                      onClick={() => {
                        onResetMemories();
                        setWallActionFeedback(
                          isArabic
                            ? 'تمت استعادة بطاقات الجدار الافتراضية.'
                            : 'Default memory wall cards restored.'
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B2314] text-[#FAF5EB] text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'استعادة الجدار الافتراضي' : 'Restore Default Wall'}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {memories.map((item) => {
                    const isSelected = selectedWallIds.includes(item.id);
                    const isSaved = savedMemoryIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleToggleStudioWallSelect(item.id)}
                        className={`relative text-start p-3 rounded-lg border transition-all cursor-pointer flex items-center gap-3 ${
                          isSelected
                            ? 'bg-[#F5EEE3] border-[#8C482A] ring-2 ring-[#C8A261]'
                            : 'bg-[#FAF7EE] border-[#E5D8C3] hover:bg-[#F5EEE3]'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-md overflow-hidden shrink-0 bg-[#E0CA9F] border border-[#D8C5A7] flex items-center justify-center">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title || ''}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="font-arabic-script text-xs text-[#3A2213] px-1 text-center line-clamp-2">
                              {item.noteText}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#381F10] truncate">
                            {item.title || item.noteText}
                          </div>
                          <div className="text-[11px] text-[#7A5B3E] truncate mt-0.5">
                            {item.date || (isArabic ? 'قصاصة خطية' : 'Handwritten Note')}
                          </div>
                          {isSaved && (
                            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#8C482A] mt-1">
                              <Bookmark className="w-3 h-3 fill-current" />
                              <span>{isArabic ? 'محفوظة' : 'Saved'}</span>
                            </div>
                          )}
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-[#8C482A] border-[#8C482A] text-white'
                              : 'bg-white border-[#C8B79C] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STUDIO 05: PRIVATE VAULT & LEGACY CHECKLIST */}
        {guide.id === 'private-vault' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE5D5]">
                <span className="text-sm font-bold text-[#381F10]">
                  {isArabic ? 'قائمة تأمين إرث العائلة' : 'Family Archive Security Checklist'}
                </span>
                <span className="font-mono text-xs font-bold text-[#8C482A] tabular-nums">
                  {completedVaultSteps} / 5
                </span>
              </div>

              {vaultChecklistItems.map((item) => {
                const checked = Boolean(checklist[item.key]);
                return (
                  <label
                    key={item.key}
                    className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#F5EEE3] border-[#C5AF89]'
                        : 'bg-[#FAF7EE] border-[#EAE0CE] hover:bg-[#F5EEE3]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setChecklist((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      className="mt-1 w-4 h-4 accent-[#8C482A] shrink-0"
                    />
                    <div>
                      <div className="text-sm font-bold text-[#381F10]">{item.title}</div>
                      <div className="text-xs text-[#5F4532] mt-0.5 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl p-6 space-y-5">
              <div className="w-11 h-11 rounded-lg bg-[#F5EEE3] border border-[#DFD2BA] flex items-center justify-center text-[#8C482A]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className={`text-xl font-bold text-[#381F10] ${
                    isArabic ? 'font-arabic-serif' : 'font-serif'
                  }`}
                >
                  {isArabic
                    ? 'متصل مباشرة بصفحة الخصوصية وميثاق الأمان'
                    : 'Connected to Our Official Privacy Charter'}
                </h3>
                <p className="text-sm text-[#5F4532] leading-relaxed mt-2">
                  {isArabic
                    ? 'راجع تفاصيل التشفير وجدول صلاحيات الأدوار، أو حمّل ملخص جاهزية خزنتك العائلية للرجوع إليه في أي وقت.'
                    : 'Inspect our encryption architecture and role governance table, or export your family readiness checklist as a clean text file.'}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#E3C292]" />
                  <span>
                    {isArabic
                      ? 'فتح وثيقة الخصوصية ومعايير الأمان'
                      : 'Open Full Privacy Charter & Policy'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleExportReadinessSummary}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FAF7EE] hover:bg-[#EFE4CF] text-[#3B2314] text-sm font-semibold rounded-lg border border-[#C5AF89] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#8C482A]" />
                  <span>
                    {isArabic ? 'تنزيل ملخص الجاهزية (.txt)' : 'Download Readiness Summary (.txt)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onBackToPrivacy}
                  className="w-full py-2 text-xs font-semibold text-[#8C482A] hover:underline cursor-pointer"
                >
                  {isArabic
                    ? 'الانتقال إلى قسم الخصوصية في الصفحة الرئيسية'
                    : 'Return to Privacy Section on Main Page'}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Sequential Pagination Across All 5 Feature Pages */}
      <section className="bg-[#F4EBDC] border-t border-[#E2D4BD] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div>
              {prevGuide ? (
                <button
                  type="button"
                  onClick={() => onSelectFeature(prevGuide.id)}
                  className="w-full text-start p-4 bg-[#FFFDF9] hover:bg-[#FAF3E6] border border-[#DFD2BA] rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-[#8C482A] inline-flex items-center gap-1">
                    {isArabic ? (
                      <ArrowRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowLeft className="w-3.5 h-3.5" />
                    )}
                    <span>{isArabic ? 'الميزة السابقة' : 'Previous Feature'}</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#381F10]">
                    {prevGuide.index}. {isArabic ? prevGuide.shortTitleAr : prevGuide.shortTitleEn}
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToFeatures}
                  className="w-full text-start p-4 bg-[#FFFDF9] hover:bg-[#FAF3E6] border border-[#DFD2BA] rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-[#8C482A]">
                    {isArabic ? 'نظرة عامة' : 'Overview'}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#381F10]">
                    {isArabic ? 'العودة إلى صفحة الميزات' : 'Back to Features Overview'}
                  </div>
                </button>
              )}
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={onBackToFeatures}
                className="px-5 py-2.5 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {isArabic ? 'عرض جميع الميزات الخمس' : 'All 5 Feature Guides'}
              </button>
            </div>

            <div>
              {nextGuide ? (
                <button
                  type="button"
                  onClick={() => onSelectFeature(nextGuide.id)}
                  className="w-full text-end p-4 bg-[#FFFDF9] hover:bg-[#FAF3E6] border border-[#DFD2BA] rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-[#8C482A] inline-flex items-center justify-end gap-1">
                    <span>{isArabic ? 'الميزة التالية' : 'Next Feature'}</span>
                    {isArabic ? (
                      <ArrowLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#381F10]">
                    {nextGuide.index}. {isArabic ? nextGuide.shortTitleAr : nextGuide.shortTitleEn}
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToPrivacy}
                  className="w-full text-end p-4 bg-[#FFFDF9] hover:bg-[#FAF3E6] border border-[#DFD2BA] rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-[#8C482A]">
                    {isArabic ? 'الأمان والخصوصية' : 'Security & Trust'}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#381F10]">
                    {isArabic ? 'العودة إلى قسم الخصوصية' : 'Return to Privacy Section'}
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
