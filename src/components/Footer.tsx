import React from 'react';
import { SaduPattern } from './SaduPattern';

interface FooterProps {
  onOpenFaq: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onNavigateSection?: (id: string) => void;
  isArabic: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenFaq,
  onOpenContact,
  onOpenPrivacy,
  onNavigateSection,
  isArabic,
}) => {
  const scrollTo = (id: string) => {
    if (onNavigateSection) {
      onNavigateSection(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#382013] text-[#F3EADB] border-t border-[#4E2E1C] relative z-20">
      
      {/* Al Sadu woven strip at the top of the footer */}
      <SaduPattern className="w-full h-3.5 opacity-90" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 w-full">
          
          {/* Left: Memory Wallet brand pinned to the left side bottom */}
          <div className="flex items-center gap-2.5 shrink-0 self-start lg:self-center">
            {/* Leather wallet icon (slightly smaller) */}
            <div className="relative w-9 h-8 bg-[#50321F] rounded-md border border-[#7D5337] p-0.5 flex items-center justify-center shrink-0">
              <div className="absolute -top-1 right-1 w-5 h-3.5 bg-[#FAF7EE] border border-[#DDD0B8] rounded-[1px] shadow-xs flex items-center justify-center overflow-hidden">
                <div className="w-3.5 h-2 bg-[#C9B18C] rounded-[1px] opacity-80" />
              </div>
              <div className="w-full h-full border border-dashed border-[#A9845B]/80 rounded flex items-center justify-between px-0.5">
                <div className="w-2 h-3 bg-[#351E11] rounded-xs border border-[#A9845B]/60" />
                <div className="w-1 h-1 rounded-full bg-[#E5C992]" />
              </div>
            </div>

            <div className="flex flex-col leading-tight text-left items-start">
              <span className={`font-serif text-xl font-bold tracking-tight text-[#FAF5EC] text-left ${isArabic ? 'font-arabic-serif' : ''}`}>
                {isArabic ? "أثر ذكرى" : "Memory Wallet"}
              </span>
              <span className="text-[10px] font-sans text-[#D7C4AF] text-left">
                {isArabic ? "توثيق الإرث العائلي الإماراتي" : "Family Keepsake Archive"}
              </span>
            </div>
          </div>

          {/* Middle: Navigation Links in ONE single horizontal line */}
          <nav className="flex flex-row flex-nowrap items-center justify-center gap-5 sm:gap-7 text-xs sm:text-sm text-[#D7C4AF] font-semibold whitespace-nowrap overflow-x-auto max-w-full scrollbar-none py-0.5">
            <button 
              onClick={() => scrollTo('home')} 
              className="hover:text-[#FFFDF8] transition-colors cursor-pointer shrink-0"
            >
              {isArabic ? "الرئيسية" : "Home"}
            </button>
            <button 
              onClick={() => scrollTo('about')} 
              className="hover:text-[#FFFDF8] transition-colors cursor-pointer shrink-0"
            >
              {isArabic ? "عن المشروع" : "About"}
            </button>
            <button 
              onClick={() => scrollTo('features')} 
              className="hover:text-[#FFFDF8] transition-colors cursor-pointer shrink-0"
            >
              {isArabic ? "الميزات" : "Features"}
            </button>
            <button 
              onClick={onOpenFaq} 
              className="hover:text-[#FFFDF8] transition-colors cursor-pointer shrink-0"
            >
              {isArabic ? "الأسئلة الشائعة" : "FAQ"}
            </button>
            <button 
              onClick={onOpenContact} 
              className="hover:text-[#FFFDF8] transition-colors cursor-pointer shrink-0"
            >
              {isArabic ? "تواصل معنا" : "Contact"}
            </button>
          </nav>

          {/* Right: Tagline */}
          <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
            <div className="hidden lg:block h-5 w-[1px] bg-[#67442B]" />
            <p className={`${isArabic ? 'font-arabic-script' : 'font-script'} text-base sm:text-lg text-[#FAF5EC] tracking-wide inline-flex items-center gap-1.5 whitespace-nowrap`}>
              <span>{isArabic ? "يبقى الأثر للأبد" : "Memories last forever"}</span>
              <span className="text-sm sm:text-base text-[#E0C097]">♡</span>
            </p>
          </div>

        </div>

        {/* Bottom subtle copyright */}
        <div className="mt-4 pt-3.5 border-t border-[#4E2E1C]/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#A98E76] gap-2">
          <p>© {new Date().getFullYear()} {isArabic ? "مشروع أثر ذكرى. حفظ التراث العائلي الإماراتي عبر الأجيال." : "Athr Thakra. Preserving Emirati family heritage across generations."}</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#FAF5EC] underline underline-offset-2 transition-colors cursor-pointer"
            >
              {isArabic ? "وثيقة الخصوصية والأمان" : "Privacy Charter"}
            </button>
            <span>·</span>
            <span>{isArabic ? "مساحة مشفرة خاصة" : "Privately encrypted"}</span>
            <span>·</span>
            <span>{isArabic ? "صُنع بكل فخر لأسر الإمارات" : "Proudly crafted for UAE families"}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
