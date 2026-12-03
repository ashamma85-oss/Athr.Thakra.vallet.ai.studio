/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AboutUsSection } from './components/AboutUsSection';
import { HeritageVideoSection } from './components/HeritageVideoSection';
import { MemoryWallSection, MemoryItem } from './components/MemoryWallSection';
import { PrivacySection } from './components/PrivacySection';
import { FeaturesHubSection } from './components/FeaturesHubSection';
import { FeatureDetailPage } from './components/FeatureDetailPage';
import { FeaturePageId } from './data/featureGuides';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { MemoryModal } from './components/MemoryModal';
import { AddMemoryModal } from './components/AddMemoryModal';
import { LoginModal } from './components/LoginModal';
import { FaqModal } from './components/FaqModal';
import { ContactUsPage } from './components/ContactUsPage';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';

const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    type: 'polaroid',
    title: 'قلعة الجاهلي وقصر الحصن',
    image: '/assets/images/memory_uae_fort_1794371487153.jpg',
    rotation: -4,
    tapeRotation: -3,
    date: 'ربيع ١٩٨٢',
    location: 'العين وأبوظبي، الإمارات',
    category: 'heritage',
    description: 'رحلة لا تُنسى إلى واحات النخيل العريقة وقلعة الجاهلي بصحبة الوالد والجد. كانت أصوات الحكايات القديمة تملأ المجلس برائحة القهوة العربية والعود الأصيل.',
  },
  {
    id: 'mem-2',
    type: 'note',
    noteText: 'حكايتنا في الإمارات ♡',
    rotation: 3,
    category: 'notes',
    description: 'صفحات مجد خُطت بوفاء الأجداد وعزيمة الآباء، نرويها لأبنائنا بكل فخر واعتزاز.',
  },
  {
    id: 'mem-3',
    type: 'polaroid',
    title: 'أطفالنا على شاطئ جميرا',
    image: '/assets/images/memory_kids_beach_1794371488098.jpg',
    rotation: -1.5,
    tapeRotation: 4,
    date: 'صيف ١٩٩٤',
    location: 'شاطئ جميرا، دبي',
    category: 'beach',
    description: 'ركضٌ بريء في مياه الخليج الدافئة مع نسيم العصر. كانت الضحكات تعلو مع كل موجة، ودفء العائلة يحيط بكل لحظة من لحظات طفولتنا الجميلة.',
  },
  {
    id: 'mem-4',
    type: 'note',
    noteText: 'أيام الطيبين.. لا تُنسى ♡',
    rotation: -2.5,
    category: 'notes',
    description: 'أيام البساطة والمحبة، حين كانت البيوت مفتوحة والقلوب عامرة بالدفء والبركة.',
  },
  {
    id: 'mem-5',
    type: 'polaroid',
    title: 'أفق الإمارات عند الأصيل',
    image: '/assets/images/memory_dubai_skyline_1794371488702.jpg',
    rotation: 3.8,
    tapeRotation: -5,
    date: 'شتاء ٢٠١٠',
    location: 'وسط مدينة دبي',
    category: 'heritage',
    description: 'مشهد شامخ لبرج خليفة يعانق الغروب الذهبي، شاهدٌ على رحلة نهضة وطن بنته سواعد أبنائه المخلصين عبر العقود.',
  },
  {
    id: 'mem-6',
    type: 'polaroid',
    title: 'ذكريات العائلة في المجلس',
    image: '/assets/images/hero_emirati_family_album_1794371486618.jpg',
    rotation: -2,
    tapeRotation: 3,
    date: 'أرشيف الأجداد الدائم',
    location: 'المجلس التراثي الكبير',
    category: 'majlis',
    description: 'اجتماع العائلة حول ألبوم الأجداد، حين تنقل الروايات الشفهية والضحكات قيم التماسك والأصالة من الآباء إلى الأحفاد.',
  },
  {
    id: 'mem-7',
    type: 'polaroid',
    title: 'ذكرى سند والأمومة',
    image: '/assets/images/memory_mother_child_1794371489015.jpg',
    rotation: 2.5,
    tapeRotation: -4,
    date: 'الشارقة ١٩٩٠',
    location: 'البيت التراثي العتيق',
    category: 'majlis',
    description: 'عطف الأمومة وأصالة المرأة الإماراتية، ترعى أجيال الغد بحنان ودفء يمتد أثره عبر السنين.',
  },
];

const WALL_MEMORIES_STORAGE_KEY = 'athr_thakra_wall_memories_v1';
const SAVED_MEMORY_IDS_STORAGE_KEY = 'athr_thakra_saved_wall_ids_v1';

const normalizeImageUrl = (url?: string) =>
  url ? url.replace(/^\/src\/assets\/images\//, '/assets/images/') : url;

const loadStoredMemories = (): MemoryItem[] => {
  try {
    const raw = window.localStorage.getItem(WALL_MEMORIES_STORAGE_KEY);
    if (!raw) return INITIAL_MEMORIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_MEMORIES;
    return parsed.map((item) => ({
      ...item,
      image: normalizeImageUrl(item?.image),
    }));
  } catch {
    return INITIAL_MEMORIES;
  }
};

const loadStoredSavedIds = (): string[] => {
  try {
    const raw = window.localStorage.getItem(SAVED_MEMORY_IDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [isArabic, setIsArabic] = useState(false);
  const [memories, setMemories] = useState<MemoryItem[]>(loadStoredMemories);
  const [savedMemoryIds, setSavedMemoryIds] = useState<string[]>(loadStoredSavedIds);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals & Feature Page state
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [isContactPageOpen, setIsContactPageOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [activeFeaturePage, setActiveFeaturePage] = useState<FeaturePageId | null>(null);

  // Sync document dir and lang
  useEffect(() => {
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.dir = isArabic ? 'rtl' : 'ltr';
  }, [isArabic]);

  // Persist memories and saved selections to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(WALL_MEMORIES_STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // Ignore storage quota errors
    }
  }, [memories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_MEMORY_IDS_STORAGE_KEY, JSON.stringify(savedMemoryIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedMemoryIds]);

  const handleToggleLang = () => {
    setIsArabic(!isArabic);
  };

  const handleAddMemory = (newMemory: MemoryItem) => {
    setMemories((prev) => [newMemory, ...prev]);
  };

  const handleDeleteMemories = (idsToDelete: string[]) => {
    if (idsToDelete.length === 0) return;
    const deleteSet = new Set(idsToDelete);
    setMemories((prev) => prev.filter((item) => !deleteSet.has(item.id)));
    setSavedMemoryIds((prev) => prev.filter((id) => !deleteSet.has(id)));
    setSelectedMemory((current) => (current && deleteSet.has(current.id) ? null : current));
  };

  const handleSaveMemories = (idsToSave: string[]) => {
    if (idsToSave.length === 0) return;
    setSavedMemoryIds((prev) => {
      const merged = Array.from(new Set([...prev, ...idsToSave]));
      try {
        window.localStorage.setItem(SAVED_MEMORY_IDS_STORAGE_KEY, JSON.stringify(merged));
        window.localStorage.setItem(WALL_MEMORIES_STORAGE_KEY, JSON.stringify(memories));
      } catch {
        // Ignore storage quota errors
      }
      return merged;
    });
  };

  const handleToggleSaveMemory = (id: string) => {
    setSavedMemoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetMemories = () => {
    setMemories(INITIAL_MEMORIES);
    setSavedMemoryIds([]);
  };

  const handleOpenFeaturePage = (id: FeaturePageId) => {
    setIsContactPageOpen(false);
    setActiveFeaturePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenContactPage = () => {
    setActiveFeaturePage(null);
    setIsContactPageOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToAnchor = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 84;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (id: string) => {
    if (activeFeaturePage || isContactPageOpen) {
      setActiveFeaturePage(null);
      setIsContactPageOpen(false);
      setTimeout(() => {
        scrollToAnchor(id);
      }, 60);
      return;
    }

    scrollToAnchor(id);
  };

  const scrollToStoryVideo = () => {
    handleNavigateSection('story-video');
  };

  const handleViewHeroPhoto = () => {
    setSelectedMemory({
      id: 'mem-hero',
      type: 'polaroid',
      title: isArabic ? 'عائلة إماراتية تتصفح ألبوم الذكريات في المجلس' : 'Emirati Multigenerational Family Gathering',
      image: '/assets/images/hero_emirati_family_album_1794371486618.jpg',
      rotation: 0,
      date: isArabic ? 'أرشيف العائلة الدائم' : 'Family Heirloom Archive',
      location: isArabic ? 'مجلس البيت الكبير، الإمارات' : 'Family Majlis, UAE',
      description: isArabic 
        ? 'ثلاثة أجيال تجتمع حول كتاب الذكريات التراثي. يروي الجد والجدة للأحفاد حكايات الأيام الخوالي، ليبقى الأثر حيّاً متوارثاً من جيل إلى جيل بكل حب وفخر.'
        : 'Three generations gather around the family keepsake album, recounting stories of resilience, gratitude, and familial warmth in the traditional Majlis.',
    });
  };

  const handleViewSecondHeroPhoto = () => {
    setSelectedMemory({
      id: 'mem-hero-majlis',
      type: 'polaroid',
      title: isArabic ? 'لمة أهلنا في المجلس التراثي' : 'Our Family Gathered in the Traditional Majlis',
      image: '/assets/aistudio/IMG_2119_296e0458.jpeg',
      rotation: 0,
      date: isArabic ? 'ذكريات المجلس الأصيل' : 'Majlis Family Portrait',
      location: isArabic ? 'المجلس الإماراتي التراثي، الإمارات' : 'Traditional Emirati Majlis, UAE',
      description: isArabic
        ? 'صورة عائلية دافئة تجمع الجدة والآباء والأبناء في المجلس التراثي بين السدو والقهوة العربية والتمر، توثق روح الترابط والأصالة الإماراتية.'
        : 'A warm multigenerational Emirati family portrait gathered in the traditional Majlis among Al Sadu textiles, Arabic coffee, and dates — celebrating togetherness and living heritage.',
    });
  };

  const handleViewPrivacyPhoto = () => {
    setSelectedMemory({
      id: 'mem-privacy',
      type: 'polaroid',
      title: isArabic ? 'الأم والطفل في البيت التراثي الأصيل' : 'Mother and Child in Heirloom Abaya',
      image: '/assets/images/memory_mother_child_1794371489015.jpg',
      rotation: 0,
      date: isArabic ? 'أرشيف الأمومة والتربية' : 'Maternal Heritage Archive',
      location: isArabic ? 'الشارقة، الإمارات' : 'Sharjah Heritage Area',
      description: isArabic 
        ? 'لحظة حانية تجسد عطف الأمومة وأصالة المرأة الإماراتية بالثوب التقليدي المطرز، ترعى النشء وتغرس فيهم قيم الأجداد.'
        : 'A tender moment showcasing the warmth of motherhood and authentic Emirati traditions, instilling heritage and love in the younger generation.',
    });
  };

  return (
    <div 
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#F6EFE3] text-[#3B2314] flex flex-col font-sans transition-all selection:bg-[#E3C89D] selection:text-[#2A160A]`}
    >
      
      {/* Top Navbar */}
      <Navbar
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenAddMemory={() => setIsAddModalOpen(true)}
        onOpenFaq={() => setIsFaqModalOpen(true)}
        onOpenContact={handleOpenContactPage}
        onNavigateSection={handleNavigateSection}
        isFeaturePageActive={Boolean(activeFeaturePage)}
        isContactPageActive={isContactPageOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isArabic={isArabic}
        onToggleLang={handleToggleLang}
      />

      {/* Main Content: Contact Us Page, Active Feature Guide Page, or Main Landing Experience */}
      <main className="flex-1">
        {isContactPageOpen ? (
          <ContactUsPage
            isArabic={isArabic}
            onBackHome={() => handleNavigateSection('home')}
            onOpenFeatures={() => handleNavigateSection('features')}
            onOpenFaq={() => setIsFaqModalOpen(true)}
          />
        ) : activeFeaturePage ? (
          <FeatureDetailPage
            featureId={activeFeaturePage}
            isArabic={isArabic}
            onSelectFeature={handleOpenFeaturePage}
            onBackToFeatures={() => handleNavigateSection('features')}
            onBackToPrivacy={() => handleNavigateSection('privacy')}
            onBackToMemoryWall={() => handleNavigateSection('memory-wall')}
            onAddMemory={handleAddMemory}
            onOpenPrivacyPolicy={() => setIsPrivacyModalOpen(true)}
            memories={memories}
            savedMemoryIds={savedMemoryIds}
            onDeleteMemories={handleDeleteMemories}
            onSaveMemories={handleSaveMemories}
            onResetMemories={handleResetMemories}
          />
        ) : (
          <>
            {/* Hero Section */}
            <HeroSection
              onStartWallet={() => setIsLoginModalOpen(true)}
              onViewHeroPhoto={handleViewHeroPhoto}
              onViewSecondHeroPhoto={handleViewSecondHeroPhoto}
              onWatchVideo={scrollToStoryVideo}
              isArabic={isArabic}
            />

            {/* How It Works Section */}
            <HowItWorksSection isArabic={isArabic} />

            {/* About Us & Cultural Identity Section */}
            <AboutUsSection
              isArabic={isArabic}
              onSelectMemory={(memory) => setSelectedMemory(memory)}
            />

            {/* Heritage Story Video Section */}
            <HeritageVideoSection
              isArabic={isArabic}
              onStartWallet={() => setIsLoginModalOpen(true)}
            />

            {/* Memory Wall Section */}
            <MemoryWallSection
              memories={memories}
              savedMemoryIds={savedMemoryIds}
              searchQuery={searchQuery}
              onSelectMemory={(memory) => setSelectedMemory(memory)}
              onAddMemory={() => setIsAddModalOpen(true)}
              onDeleteMemories={handleDeleteMemories}
              onSaveMemories={handleSaveMemories}
              onResetMemories={handleResetMemories}
              isArabic={isArabic}
            />

            {/* 5 Interactive Feature Pages Hub (Linked to Privacy & Security below) */}
            <FeaturesHubSection
              isArabic={isArabic}
              onSelectFeature={handleOpenFeaturePage}
              onJumpToPrivacy={() => handleNavigateSection('privacy')}
            />

            {/* Privacy Highlight Section */}
            <PrivacySection
              onOpenPrivacyPolicy={() => setIsPrivacyModalOpen(true)}
              onLearnMore={() => setIsFaqModalOpen(true)}
              onViewPrivacyPhoto={handleViewPrivacyPhoto}
              onOpenFeature={handleOpenFeaturePage}
              isArabic={isArabic}
            />

            {/* Call to Action Banner */}
            <CtaBanner
              onStartWallet={() => setIsLoginModalOpen(true)}
              onOpenContact={handleOpenContactPage}
              isArabic={isArabic}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenFaq={() => setIsFaqModalOpen(true)}
        onOpenContact={handleOpenContactPage}
        onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
        onNavigateSection={handleNavigateSection}
        isArabic={isArabic}
      />

      {/* Interactive Modals */}
      <MemoryModal
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
        isArabic={isArabic}
        isSaved={selectedMemory ? savedMemoryIds.includes(selectedMemory.id) : false}
        canDelete={selectedMemory ? memories.some((m) => m.id === selectedMemory.id) : false}
        onToggleSave={
          selectedMemory ? () => handleToggleSaveMemory(selectedMemory.id) : undefined
        }
        onDelete={
          selectedMemory ? () => handleDeleteMemories([selectedMemory.id]) : undefined
        }
      />

      <AddMemoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddMemory}
        isArabic={isArabic}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        isArabic={isArabic}
      />

      <FaqModal
        isOpen={isFaqModalOpen}
        onClose={() => setIsFaqModalOpen(false)}
        isArabic={isArabic}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        isArabic={isArabic}
      />

    </div>
  );
}
