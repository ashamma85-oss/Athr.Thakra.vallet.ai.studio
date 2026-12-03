import React, { useState } from 'react';
import { Search, Menu, X, Globe } from 'lucide-react';

interface NavbarProps {
  onOpenLogin: () => void;
  onOpenAddMemory: () => void;
  onOpenFaq: () => void;
  onOpenContact?: () => void;
  onNavigateSection?: (id: string) => void;
  isFeaturePageActive?: boolean;
  isContactPageActive?: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isArabic: boolean;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenLogin,
  onOpenFaq,
  onOpenContact,
  onNavigateSection,
  isFeaturePageActive = false,
  isContactPageActive = false,
  searchQuery,
  setSearchQuery,
  isArabic,
  onToggleLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    if (onNavigateSection) {
      onNavigateSection(id);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getNavLinkClass = (key: string) => {
    const isActive =
      (key === 'features' && isFeaturePageActive) ||
      (key === 'contact' && isContactPageActive) ||
      (!isFeaturePageActive && !isContactPageActive && activeSection === key);

    return isActive
      ? 'text-[#3B2314] font-bold border-b-2 border-[#8C482A] pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : 'text-[#543924] hover:text-[#3B2314] border-b-2 border-transparent hover:border-[#C7A67A] pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer';
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6EFE3]/95 backdrop-blur-md transition-all border-b border-[#E8DEC8]/80 shadow-[0_2px_8px_rgba(59,35,20,0.04)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3 xl:gap-4">
        
        {/* Brand / Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          {/* Detailed Leather Wallet Icon */}
          <div className="relative w-10 h-9 sm:w-11 sm:h-10 bg-[#7B5836] rounded-md shadow-sm border border-[#5E4024] p-1 flex items-center justify-center transition-transform group-hover:scale-105">
            {/* Peeking Polaroid / Photo */}
            <div className="absolute -top-1.5 right-1.5 w-6 h-4 bg-[#FAF7EE] border border-[#DDD0B8] rounded-[2px] shadow-[0_1px_2px_rgba(0,0,0,0.15)] flex items-center justify-center overflow-hidden">
              <div className="w-4 h-2.5 bg-[#C9B18C] rounded-[1px] opacity-75" />
            </div>
            {/* Wallet body details */}
            <div className="w-full h-full border border-dashed border-[#A9845B]/60 rounded flex items-center justify-between px-1">
              <div className="w-2.5 h-4 bg-[#54381E] rounded-sm border border-[#A9845B]/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#E5C992] shadow-inner" />
            </div>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-arabic-serif text-xl sm:text-2xl font-bold tracking-tight text-[#3B2314]">
              {isArabic ? "أثر ذكرى" : "Athr Thakra"}
            </span>
            <span className="text-[11px] font-sans text-[#8C6D4D] tracking-wider -mt-0.5 font-semibold">
              {isArabic ? "محفظة ذكريات العائلة" : "Memory Wallet"}
            </span>
          </div>
        </a>

        {/* Center Navigation Links - Desktop (All 10 items inside the single top bar) */}
        <nav
          aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
          className="hidden md:flex items-center gap-2.5 lg:gap-3.5 xl:gap-4 text-[#543924] text-xs lg:text-[13px] xl:text-[14px] font-medium min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
            className={getNavLinkClass('home')}
          >
            {isArabic ? "الرئيسية" : "Home"}
          </a>
          <a
            href="#about"
            onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
            className={getNavLinkClass('about')}
          >
            {isArabic ? "عن المشروع" : "About"}
          </a>
          <a
            href="#vision"
            onClick={(e) => { e.preventDefault(); scrollToSection('vision'); }}
            className={getNavLinkClass('vision')}
          >
            {isArabic ? "غايتنا" : "Our Purpose"}
          </a>
          <a
            href="#values"
            onClick={(e) => { e.preventDefault(); scrollToSection('values'); }}
            className={getNavLinkClass('values')}
          >
            {isArabic ? "قيمنا" : "Our Values"}
          </a>
          <a
            href="#our-message"
            onClick={(e) => { e.preventDefault(); scrollToSection('our-message'); }}
            className={getNavLinkClass('our-message')}
          >
            {isArabic ? "رسالتنا" : "Our Message"}
          </a>
          <a
            href="#features"
            onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
            className={getNavLinkClass('features')}
          >
            {isArabic ? "الميزات" : "Features"}
          </a>
          <a
            href="#memory-wall"
            onClick={(e) => { e.preventDefault(); scrollToSection('memory-wall'); }}
            className={getNavLinkClass('memory-wall')}
          >
            {isArabic ? "جدار الذكريات" : "Memory Wall"}
          </a>
          <a
            href="#story-video"
            onClick={(e) => { e.preventDefault(); scrollToSection('story-video'); }}
            className={`${getNavLinkClass('story-video')} inline-flex items-center gap-1`}
          >
            <span className="text-[10px] text-[#8C482A]">▶</span>
            <span>{isArabic ? "قصة الأثر" : "Story Film"}</span>
          </a>
          <button
            type="button"
            onClick={onOpenFaq}
            className={getNavLinkClass('faq')}
          >
            {isArabic ? "الأسئلة الشائعة" : "FAQ"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveSection('contact');
              if (onOpenContact) onOpenContact();
            }}
            className={getNavLinkClass('contact')}
          >
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </button>
        </nav>

        {/* Right Zone: Search + Language Toggle + Log In CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Search bar */}
          <div className="relative hidden xl:block w-40 2xl:w-52">
            <Search className={`absolute ${isArabic ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D4D]`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isArabic ? "ابحث في الذكريات..." : "Search memories..."}
              className={`w-full bg-[#EFE5D3]/70 hover:bg-[#EFE5D3] focus:bg-[#FAF6EE] text-[#3B2314] placeholder-[#8C6D4D] text-xs sm:text-sm ${isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 rounded-full border border-[#D8C7AA] focus:outline-none focus:ring-1 focus:ring-[#8C482A] transition-all`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className={`absolute ${isArabic ? 'left-2.5' : 'right-2.5'} top-1/2 -translate-y-1/2 text-xs text-[#8C6D4D] hover:text-[#3B2314] cursor-pointer`}
                aria-label={isArabic ? "مسح البحث" : "Clear search"}
              >
                ✕
              </button>
            )}
          </div>

          {/* Language Toggle Button */}
          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EFE5D3]/80 hover:bg-[#E5D7BF] text-[#4A2E1B] text-xs font-semibold rounded-full border border-[#D5C2A2] transition-colors cursor-pointer whitespace-nowrap"
            title="تبديل اللغة / Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#8C482A]" />
            <span>{isArabic ? "English" : "العربية"}</span>
          </button>

          {/* Log In Button */}
          <button
            type="button"
            onClick={onOpenLogin}
            className="px-4 sm:px-5 py-2 bg-[#4A2E1B] hover:bg-[#341F12] text-[#FDFBF7] text-xs sm:text-sm font-semibold rounded-full shadow-sm hover:shadow transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            {isArabic ? "تسجيل الدخول" : "Log In"}
          </button>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#3B2314] hover:bg-[#EAE0CD] rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F6EFE3] border-t border-[#E4D7C0] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="relative w-full pt-1">
            <Search className={`absolute ${isArabic ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D4D]`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isArabic ? "ابحث في ذكريات العائلة..." : "Search memories..."}
              className={`w-full bg-[#EFE5D3] text-[#3B2314] placeholder-[#8C6D4D] text-sm ${isArabic ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-full border border-[#D8C7AA] focus:outline-none`}
            />
          </div>
          <div className="flex flex-col space-y-1.5 pt-2 text-[#4A3220] font-medium text-base">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "الرئيسية" : "Home"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "عن المشروع" : "About"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('vision')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "غايتنا" : "Our Purpose"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('values')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "قيمنا" : "Our Values"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('our-message')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "رسالتنا" : "Our Message"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "الميزات" : "Features"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('memory-wall')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "جدار الذكريات" : "Memory Wall"}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('story-video')}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors flex items-center gap-2"
            >
              <span className="text-xs text-[#8C482A]">▶</span>
              <span>{isArabic ? "قصة الأثر (فيديو)" : "Story Film"}</span>
            </button>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onOpenFaq(); }}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "الأسئلة الشائعة" : "FAQ"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setActiveSection('contact');
                if (onOpenContact) onOpenContact();
              }}
              className="text-start py-2 px-3 hover:bg-[#ECE1CF] rounded-md transition-colors"
            >
              {isArabic ? "تواصل معنا" : "Contact Us"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
