import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  Sparkles, 
  BookOpen, 
  Heart, 
  Shield, 
  Film, 
  Tablet, 
  ZoomIn, 
  ZoomOut, 
  X, 
  Eye, 
  EyeOff, 
  RotateCcw 
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { BotanicalSprig } from './BotanicalSprig';
import { SaduPattern } from './SaduPattern';

interface HeritageFilm {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  src: string;
  badgeAr: string;
  badgeEn: string;
  tabLabelAr: string;
  tabLabelEn: string;
  milestones: Array<{
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
    icon: 'book' | 'heart' | 'tablet' | 'shield';
  }>;
}

const FILMS: HeritageFilm[] = [
  {
    id: 'athr-story-film',
    titleAr: 'أثر ذكرى.. حكاية المجلس والأجداد',
    titleEn: 'Athr Thakra — Our Heritage Story Film',
    subtitleAr: 'من رمال الإمارات ودفء المجلس، تنبض صفحات الألبوم القديم بحكايات الأجداد لتبقى حيّة في محفظة «أثر ذكرى».',
    subtitleEn: 'From the golden desert sands to the warmth of the traditional Majlis, watch ancestral photographs and family stories come alive inside Athr Thakra.',
    src: '/assets/aistudio/gemini_generated_video_7fdc0107_71919ac1.mp4',
    badgeAr: 'فيلم قصة الأثر • جديد',
    badgeEn: 'Official Story Film • New',
    tabLabelAr: '✨ فيلم قصة الأثر (جديد)',
    tabLabelEn: '✨ Heritage Story Film (New)',
    milestones: [
      {
        titleAr: '١. محفظة أثر ذكرى',
        titleEn: '1. The Memory Wallet Reveal',
        descAr: 'بداية دافئة من كثبان الإمارات الذهبية تكشف هوية محفظة ذكريات العائلة.',
        descEn: 'Golden light over Emirati desert dunes unveils the Athr Thakra heirloom memory wallet.',
        icon: 'shield',
      },
      {
        titleAr: '٢. حكايات المجلس الدافئة',
        titleEn: '2. Stories in the Majlis',
        descAr: 'الجد والأم والطفلة يتصفحون ألبوم العائلة فتتألق ذكريات الأحباب أمام أعينهم.',
        descEn: 'Three generations turn album pages over Arabic coffee and dates as cherished memories illuminate the room.',
        icon: 'heart',
      },
      {
        titleAr: '٣. إرث الأجداد المتوارث',
        titleEn: '3. Ancestral Legacy Preserved',
        descAr: 'صور الأجداد التاريخية تتوسط الأجيال الجديدة لتصون الجذور للأبد.',
        descEn: 'Framed vintage ancestral portraits connect past heritage with the smiling generations of today.',
        icon: 'book',
      },
    ],
  },
  {
    id: 'tablet-experience',
    titleAr: 'تجربة اللوح التفاعلي وجدار الذكريات',
    titleEn: 'Interactive Tablet & Memory Wall',
    subtitleAr: 'شاهد التفاعل الحي مع جدار الذكريات والقصاصات الصوتية العائلية بالصوت الأصلي الأصيل.',
    subtitleEn: 'Live demonstration showing how the interactive tablet brings family memories and voice recordings to life.',
    src: '/assets/aistudio/gemini_generated_video_5a71f123_aa475fef.mp4',
    badgeAr: 'عرض تفاعلي حي',
    badgeEn: 'Interactive Tablet Demo',
    tabLabelAr: '📱 تجربة اللوح التفاعلي',
    tabLabelEn: '📱 Interactive Tablet Demo',
    milestones: [
      {
        titleAr: '١. فتح جدار الذكريات',
        titleEn: '1. Launching Memory Wall',
        descAr: 'لمس الشاشة لاستعراض صور البولارويد والقصاصات التراثية العائمة.',
        descEn: 'Touching the screen to reveal floating polaroids and ancestral keepsakes.',
        icon: 'tablet',
      },
      {
        titleAr: '٢. تشغيل التسجيل الصوتي',
        titleEn: '2. Live Audio Storytelling',
        descAr: 'الاستماع للروايات الشفهية وموجات الصوت التفاعلية في بيت الجد.',
        descEn: 'Reliving oral histories with authentic voices and live waveform audio.',
        icon: 'heart',
      },
      {
        titleAr: '٣. الخزنة العائلية للأبد',
        titleEn: '3. Lasting Family Archive',
        descAr: 'توثيق الإرث الإماراتي في ختام مشرق يحفظ الذكرى للأجيال.',
        descEn: 'Sealing memories forever with warmth, pride, and encrypted security.',
        icon: 'shield',
      },
    ],
  },
  {
    id: 'majlis-heirloom',
    titleAr: 'من أصالة الماضي.. إلى إرث المستقبل',
    titleEn: 'From Past Authenticity to Future Heritage',
    subtitleAr: 'شاهد كيف تنتقل حكايات الأجداد من صفحات الألبوم الورقي في المجلس، إلى شاشات الأحفاد وخزنة «أثر ذكرى» الرقمية.',
    subtitleEn: 'Watch how family stories travel from the golden pages of the traditional heirloom album to the digital vault of Athr Thakra.',
    src: '/assets/aistudio/gemini_generated_video_cfed6aaa_bb3837e6.mp4',
    badgeAr: 'فيلم الأثر الوثائقي',
    badgeEn: 'Documentary Story Film',
    tabLabelAr: '🎞️ قصة المجلس والأجداد',
    tabLabelEn: '🎞️ The Majlis Heirloom Film',
    milestones: [
      {
        titleAr: '١. تقليب صفحات الأجداد',
        titleEn: '1. Flipping Ancestral Pages',
        descAr: 'الدفء العائلي في المجلس ولمسة الصور الورقية العتيقة.',
        descEn: 'The warmth of elders sharing memories from antique photo albums.',
        icon: 'book',
      },
      {
        titleAr: '٢. بهجة الأحفاد بالرواية',
        titleEn: '2. Children’s Heritage Joy',
        descAr: 'انتقال القصص والضحكات العائلية بصدق بين الأجيال.',
        descEn: 'Laughter and oral histories bonding grandparents with their grandkids.',
        icon: 'heart',
      },
      {
        titleAr: '٣. الخزنة الرقمية المشفرة',
        titleEn: '3. Private Digital Vault',
        descAr: 'رقمنة الذكريات في متناول الصغار بأعلى درجات الأمان والخصوصية.',
        descEn: 'Securely accessible on tablets so future generations never lose their roots.',
        icon: 'shield',
      },
    ],
  },
];

interface HeritageVideoSectionProps {
  isArabic: boolean;
  onStartWallet: () => void;
}

export const HeritageVideoSection: React.FC<HeritageVideoSectionProps> = ({ 
  isArabic, 
  onStartWallet 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedFilmId, setSelectedFilmId] = useState<string>('athr-story-film');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isPureMode, setIsPureMode] = useState<boolean>(false);
  const [showCenterFeedback, setShowCenterFeedback] = useState<boolean>(false);

  const activeFilm = FILMS.find(f => f.id === selectedFilmId) || FILMS[0];

  const handleSelectFilm = (filmId: string) => {
    setSelectedFilmId(filmId);
    setZoomScale(1);
    setIsPlaying(false);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.load();
        videoRef.current.muted = isMuted;
        videoRef.current.volume = volume;
      }
    }, 50);
  };

  // Keyboard shortcut: Escape exits zoom or pure mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
          setZoomScale(1);
        }
        if (isPureMode) {
          setIsPureMode(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed, isPureMode]);

  // Lock body scroll when zoomed
  useEffect(() => {
    if (isZoomed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isZoomed]);

  // Set initial audio volume without auto-playing until pressed directly
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1.0;
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.muted = isMuted;
      videoRef.current.volume = volume;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setShowCenterFeedback(true);
    setTimeout(() => setShowCenterFeedback(false), 650);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    if (!nextMuted) {
      videoRef.current.volume = volume > 0 ? volume : 1;
    }
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      if (val === 0) {
        videoRef.current.muted = true;
        setIsMuted(true);
      } else {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  const enableSoundImmediately = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1.0;
      setIsMuted(false);
      setVolume(1);
    }
  };

  const handleZoomIn = () => {
    setIsZoomed(true);
  };

  const handleExitZoom = () => {
    setIsZoomed(false);
    setZoomScale(1);
  };

  const stepZoomScale = (delta: number) => {
    setZoomScale(prev => {
      const next = Math.round((prev + delta) * 10) / 10;
      return Math.min(Math.max(next, 1), 2.2);
    });
  };

  return (
    <section id="story-video" className="relative py-20 sm:py-28 bg-[#F3EADB] overflow-hidden">
      {/* Background grain texture */}
      <div className="absolute inset-0 bg-parchment opacity-50 pointer-events-none" />

      {/* Decorative Botanical Sprigs framing the video section */}
      <div className="absolute -left-6 top-16 z-10 pointer-events-none">
        <BotanicalSprig className="w-32 sm:w-44 h-64 sm:h-80 text-[#7D6040]" variant="left" />
      </div>
      <div className="absolute -right-6 bottom-16 z-10 pointer-events-none">
        <BotanicalSprig className="w-32 sm:w-44 h-64 sm:h-80 text-[#7D6040]" variant="right" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-4 sm:gap-8 mb-4">
            <div className="h-[1px] w-14 sm:w-28 bg-[#A88863]/60 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
            </div>
            
            <h2 className="font-arabic-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#381F10] tracking-tight">
              {isArabic ? activeFilm.titleAr : activeFilm.titleEn}
            </h2>
            
            <div className="h-[1px] w-14 sm:w-28 bg-[#A88863]/60 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
            </div>
          </div>

          <p className="font-sans text-base sm:text-lg text-[#634934] max-w-2xl mx-auto leading-relaxed">
            {isArabic ? activeFilm.subtitleAr : activeFilm.subtitleEn}
          </p>

          {/* Video Switcher Tabs (Choose between Film 1 and Film 2) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {FILMS.map((film) => {
              const isSelected = film.id === selectedFilmId;
              return (
                <button
                  key={film.id}
                  onClick={() => handleSelectFilm(film.id)}
                  className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#8C482A] text-white ring-2 ring-[#C8A261] shadow-md scale-105'
                      : 'bg-[#EAE0CF] text-[#4A2E1B] hover:bg-[#E2D4BF] border border-[#D5C2A2]'
                  }`}
                >
                  <span>{isArabic ? film.tabLabelAr : film.tabLabelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Player Display Container */}
        <div className={`transition-all duration-300 ${
          isZoomed 
            ? "fixed inset-0 z-[100] bg-[#160B05]/95 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 lg:p-8" 
            : "relative max-w-4xl mx-auto"
        }`}>
          
          {/* Top Washi Tape Corner Accents (Hidden in Zoom mode) */}
          {!isZoomed && (
            <>
              <WashiTape
                className="-top-3 left-8 sm:left-14"
                rotation={-5}
                width="w-28 sm:w-32"
                height="h-7 sm:h-8"
              />
              <WashiTape
                className="-top-3 right-8 sm:right-14"
                rotation={6}
                width="w-28 sm:w-32"
                height="h-7 sm:h-8"
              />
            </>
          )}

          {/* Zoom Mode Header Bar (Only visible in Zoom mode) */}
          {isZoomed && (
            <div className="flex items-center justify-between text-white pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-[#C8A261]/40">
                  <Sparkles className="w-3.5 h-3.5 text-[#E0C097]" />
                  <span className="font-arabic-serif font-bold text-xs sm:text-sm text-[#F3E5D0]">
                    {isArabic ? activeFilm.titleAr : activeFilm.titleEn}
                  </span>
                </div>
                
                {/* Zoom Scale Adjuster */}
                <div className="hidden sm:flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 text-xs">
                  <button 
                    onClick={() => stepZoomScale(-0.2)}
                    className="p-1 hover:text-[#E0C097] cursor-pointer"
                    title={isArabic ? "تصغير" : "Zoom out"}
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 font-mono text-[#E0C097]">{Math.round(zoomScale * 100)}%</span>
                  <button 
                    onClick={() => stepZoomScale(0.2)}
                    className="p-1 hover:text-[#E0C097] cursor-pointer"
                    title={isArabic ? "تكبير" : "Zoom in"}
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  {zoomScale !== 1 && (
                    <button 
                      onClick={() => setZoomScale(1)}
                      className="ml-1 text-[11px] text-white/60 hover:text-white underline cursor-pointer"
                    >
                      {isArabic ? "إعادة ضبط" : "Reset"}
                    </button>
                  )}
                </div>
              </div>

              {/* Top Exit Button */}
              <button
                onClick={handleExitZoom}
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center gap-2 text-xs sm:text-sm font-bold border border-white/20 transition-all cursor-pointer shadow-md"
                title={isArabic ? "خروج من وضع التكبير (Esc)" : "Exit Zoom (Esc)"}
              >
                <X className="w-4 h-4 text-red-300" />
                <span>{isArabic ? "خروج من التكبير" : "Exit Zoom"}</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono hidden sm:inline">ESC</span>
              </button>
            </div>
          )}

          {/* Heirloom Leather & Brass Framed Screen / Zoomed Theater Frame */}
          <div className={`relative transition-all duration-300 ${
            isZoomed
              ? "max-w-6xl max-h-[75vh] w-full mx-auto my-auto aspect-video rounded-2xl bg-black shadow-[0_25px_70px_rgba(0,0,0,0.85)] border-2 border-[#8C482A] overflow-hidden"
              : "bg-[#331C0E] p-3 sm:p-5 rounded-2xl shadow-[0_20px_50px_rgba(45,24,12,0.35)] border-2 border-[#54351E]"
          }`}>
            
            {/* Inner Screen Area */}
            <div 
              className={`relative rounded-xl overflow-hidden bg-black aspect-video group ${
                isZoomed ? "w-full h-full" : ""
              }`}
            >
              <div 
                className="w-full h-full overflow-hidden flex items-center justify-center cursor-pointer"
                onClick={togglePlay}
              >
                <video
                  key={activeFilm.src}
                  ref={videoRef}
                  src={activeFilm.src}
                  style={{ transform: `scale(${zoomScale})`, transition: 'transform 0.2s ease-out' }}
                  className="w-full h-full object-cover"
                  preload="metadata"
                  loop
                  muted={isMuted}
                  playsInline
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              </div>

              {/* Center Play Button when paused so user presses directly to start */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center z-10 bg-black/25 hover:bg-black/35 transition-colors cursor-pointer group/play"
                  aria-label={isArabic ? "تشغيل الفيديو" : "Play video"}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#8C482A]/95 group-hover/play:bg-[#A85834] text-white flex items-center justify-center shadow-2xl border-2 border-[#E0C097]/70 transition-transform group-hover/play:scale-105 active:scale-95">
                    <Play className={`w-7 h-7 sm:w-8 sm:h-8 ${isArabic ? 'mr-0.5' : 'ml-1'}`} />
                  </div>
                </button>
              )}

              {/* Center Play/Pause tactile ripple badge */}
              {isPlaying && showCenterFeedback && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 animate-in fade-in zoom-in-75 duration-200">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-2xl">
                    <Play className={`w-8 h-8 ${isArabic ? 'mr-1' : 'ml-1'}`} />
                  </div>
                </div>
              )}

              {/* Gentle vintage film grain scrim */}
              <div className="absolute inset-0 bg-[#A67C4A]/5 mix-blend-color-burn pointer-events-none" />

              {/* Prominent Original Sound Activation Button when muted (Hidden in Pure mode) */}
              {isMuted && !isPureMode && (
                <button 
                  onClick={enableSoundImmediately}
                  className="absolute top-4 right-4 z-30 flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#8C482A]/95 hover:bg-[#A85834] text-white rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.4)] border border-white/20 transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
                  title={isArabic ? "تشغيل الصوت الأصلي" : "Enable original sound"}
                >
                  <Volume2 className="w-4 h-4 animate-bounce" />
                  <span className="text-xs font-bold font-sans">
                    {isArabic ? "تشغيل الصوت الأصلي 🔊" : "Play Original Sound 🔊"}
                  </span>
                </button>
              )}

              {/* Video Overlay Top Badge (Hidden in Pure mode) */}
              {!isPureMode && (
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 pointer-events-none">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/20 text-white text-xs sm:text-sm">
                    <Sparkles className="w-3.5 h-3.5 text-[#E0C097]" />
                    <span className="font-arabic-serif font-bold">
                      {isArabic ? activeFilm.badgeAr : activeFilm.badgeEn}
                    </span>
                  </div>
                </div>
              )}

              {/* Pure Mode Quick Exit Pill (Floating when Pure Mode is Active) */}
              {isPureMode && (
                <button
                  onClick={() => setIsPureMode(false)}
                  className="absolute top-4 left-4 z-30 px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 border border-white/20 text-xs font-bold backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                  title={isArabic ? "إلغاء وضع العرض النقي" : "Exit Pure Mode"}
                >
                  <EyeOff className="w-3.5 h-3.5 text-[#E0C097]" />
                  <span>{isArabic ? "خروج من العرض النقي" : "Exit Pure Mode"}</span>
                </button>
              )}

              {/* Bottom Video Controls Dock (Always visible & interactive at the bottom) */}
              <div className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 sm:p-5 transition-opacity duration-300 z-20 ${
                isPureMode ? "opacity-0 hover:opacity-100" : "opacity-100"
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-3 text-white">
                  
                  {/* Left/Start: Play/Pause button + Volume slider */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    
                    {/* Play/Pause Button at the bottom */}
                    <button
                      onClick={togglePlay}
                      className="px-3.5 sm:px-4 py-2 rounded-full bg-[#8C482A] hover:bg-[#A85834] text-white flex items-center gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer shrink-0 font-bold text-xs sm:text-sm"
                      title={isPlaying ? (isArabic ? "إيقاف مؤقت" : "Pause") : (isArabic ? "تشغيل" : "Play")}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className={`w-4 h-4 ${isArabic ? 'mr-0.5' : 'ml-0.5'}`} />}
                      <span className="font-arabic-serif">
                        {isPlaying ? (isArabic ? "إيقاف" : "Pause") : (isArabic ? "تشغيل" : "Play")}
                      </span>
                    </button>

                    {/* Audio Mute & Volume Slider */}
                    <div className="flex items-center gap-1.5 sm:gap-2 bg-black/50 px-2.5 sm:px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
                      <button
                        onClick={toggleMute}
                        className="text-white hover:text-[#E0C097] transition-colors cursor-pointer"
                        title={isMuted ? (isArabic ? "إلغاء الكتم" : "Unmute") : (isArabic ? "كتم الصوت" : "Mute")}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4 text-red-300" /> : <Volume2 className="w-4 h-4 text-[#E0C097]" />}
                      </button>

                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-14 sm:w-20 accent-[#8C482A] h-1.5 bg-white/30 rounded-lg cursor-pointer"
                        aria-label="Volume slider"
                      />

                      <span className="text-[11px] sm:text-xs text-[#EAE0D0] font-sans font-medium hidden md:inline ml-1">
                        {isMuted 
                          ? (isArabic ? "مكتوم" : "Muted") 
                          : `${Math.round(volume * 100)}%`}
                      </span>
                    </div>

                  </div>

                  {/* Right/End: Pure Mode button, Zoom In button, Exit button, and Start Vault */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    
                    {/* Pure Mode Toggle Button */}
                    <button
                      onClick={() => setIsPureMode(!isPureMode)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-sm ${
                        isPureMode 
                          ? 'bg-[#C8A261] text-[#341F10] ring-2 ring-white/40 shadow' 
                          : 'bg-black/50 hover:bg-black/75 text-white/90 border border-white/20'
                      }`}
                      title={isArabic ? "وضع العرض النقي بدون نصوص" : "Pure viewing mode without overlays"}
                    >
                      {isPureMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span className="font-arabic-serif hidden sm:inline">
                        {isPureMode ? (isArabic ? "عرض نقي ✓" : "Pure On") : (isArabic ? "عرض نقي" : "Pure View")}
                      </span>
                    </button>

                    {/* Zoom In Button (Shown when not zoomed) */}
                    {!isZoomed ? (
                      <button
                        onClick={handleZoomIn}
                        className="px-3.5 py-1.5 rounded-full bg-[#52331E] hover:bg-[#684227] text-white text-xs sm:text-sm font-bold border border-[#C8A261]/50 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-md"
                        title={isArabic ? "تكبير الفيديو لملء الشاشة" : "Zoom video full screen"}
                      >
                        <ZoomIn className="w-4 h-4 text-[#E0C097]" />
                        <span className="font-arabic-serif">{isArabic ? "تكبير الفيديو" : "Zoom"}</span>
                      </button>
                    ) : (
                      /* Exit Zoom Button at the bottom (Shown when zoomed) */
                      <button
                        onClick={handleExitZoom}
                        className="px-4 py-1.5 rounded-full bg-red-700/90 hover:bg-red-600 text-white text-xs sm:text-sm font-bold shadow-xl border border-white/30 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        title={isArabic ? "خروج من وضع التكبير" : "Exit Zoom"}
                      >
                        <X className="w-4 h-4" />
                        <span className="font-arabic-serif">{isArabic ? "خروج من التكبير (Exit)" : "Exit Zoom ✕"}</span>
                      </button>
                    )}

                    {/* Start Vault Action Button (Only in normal view) */}
                    {!isZoomed && (
                      <button
                        onClick={onStartWallet}
                        className="hidden md:inline-flex px-4 py-1.5 bg-[#FAF5EB] hover:bg-white text-[#381F10] text-xs font-bold rounded-full transition-all shadow hover:scale-105 active:scale-95 cursor-pointer font-arabic-serif"
                      >
                        {isArabic ? "ابدأ حفظ ذكرياتك ←" : "Start Vault →"}
                      </button>
                    )}

                  </div>

                </div>
              </div>

            </div>

          </div>

          {/* Zoom Mode Bottom Exit Bar (Explicitly positioned at the bottom of the zoomed theater) */}
          {isZoomed && (
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-white shrink-0">
              <div className="text-xs text-white/70 font-sans hidden sm:block">
                {isArabic ? "اضغط على زر الخروج أو مفتاح Escape للعودة إلى الصفحة" : "Press Exit or Escape to return to the page"}
              </div>

              {/* Bottom Exit Button */}
              <button
                onClick={handleExitZoom}
                className="mx-auto sm:mx-0 px-6 py-2.5 rounded-full bg-[#8C482A] hover:bg-[#A85834] text-white text-sm font-bold shadow-2xl border-2 border-[#C8A261] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span className="font-arabic-serif">{isArabic ? "خروج من التكبير (Exit Zoom)" : "Exit Zoom ✕"}</span>
              </button>
            </div>
          )}

          {/* 3 Story Milestones from the Active Video (Hidden in Zoom mode) */}
          {!isZoomed && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {activeFilm.milestones.map((m, idx) => (
              <div key={idx} className="p-4 bg-[#FAF7EE] rounded-xl border border-[#DDD0B9] flex items-start gap-3 shadow-sm">
                <div className="p-2 bg-[#EFE3CF] rounded-lg text-[#8C482A] shrink-0 mt-0.5">
                  {m.icon === 'tablet' ? (
                    <Tablet className="w-4 h-4" />
                  ) : m.icon === 'heart' ? (
                    <Heart className="w-4 h-4" />
                  ) : m.icon === 'book' ? (
                    <BookOpen className="w-4 h-4" />
                  ) : (
                    <Shield className="w-4 h-4" />
                  )}
                </div>
                <div className="text-right flex-1">
                  <h4 className="font-arabic-serif text-sm font-bold text-[#381F10]">
                    {isArabic ? m.titleAr : m.titleEn}
                  </h4>
                  <p className="text-xs text-[#6B503B] mt-1 leading-relaxed">
                    {isArabic ? m.descAr : m.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
          )}

        </div>

      </div>

      {/* Sadu Pattern Ribbon Divider */}
      <div className="mt-14">
        <SaduPattern className="w-full h-3" />
      </div>
    </section>
  );
};
