import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { BotanicalSprig } from './BotanicalSprig';
import { UaeSkyline } from './UaeSkyline';
import { TornPaperEdge } from './TornPaperEdge';
import { SaduPattern } from './SaduPattern';

interface HeroSectionProps {
  onStartWallet: () => void;
  onViewHeroPhoto: () => void;
  onViewSecondHeroPhoto?: () => void;
  onWatchVideo?: () => void;
  isArabic: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  onStartWallet, 
  onViewHeroPhoto,
  onViewSecondHeroPhoto,
  onWatchVideo,
  isArabic
}) => {
  return (
    <section id="home" className="relative pt-6 sm:pt-10 pb-16 overflow-hidden bg-[#F6EFE3]">
      {/* Background warm grain and vignette */}
      <div className="absolute inset-0 bg-parchment opacity-75 pointer-events-none" />

      {/* UAE Skyline silhouette positioned along the lower background of the hero */}
      <div className="absolute bottom-6 left-0 right-0 z-0">
        <UaeSkyline opacity={0.35} className="w-full h-32 sm:h-44 text-[#8C6B46]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[520px]">
          
          {/* LEFT COLUMN: Main Headline & Call to Action */}
          <div className="lg:col-span-5 flex flex-col justify-center items-start text-left pt-2 pb-6 w-full">
            
            {/* Hand-drawn heart floating above on the left */}
            <div className="mb-2 sm:mb-4 select-none">
              <svg width="44" height="40" viewBox="0 0 50 45" fill="none" className="text-[#8C6B46] stroke-current">
                <path 
                  d="M25,38 C25,38 7,26 4,14 C1.5,4 12,0 20,7 C23,10 25,13 25,13 C25,13 27,10 30,7 C38,0 48.5,4 46,14 C43,26 25,38 25,38 Z" 
                  strokeWidth="1.8" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="opacity-80"
                />
              </svg>
            </div>

            {/* Main Headline */}
            {isArabic ? (
              <h1 className="font-arabic-serif text-4xl sm:text-5xl lg:text-[50px] leading-[1.22] tracking-tight text-[#331C0E] font-bold text-right w-full">
                أکثر من مجرد صور..<br />
                إرث عائلي يمتد{' '}
                <span className="font-arabic-script text-[1.18em] font-normal text-[#8C482A] inline-block">
                  للأثر والأبد.
                </span>
              </h1>
            ) : (
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[50px] xl:text-[54px] leading-[1.12] tracking-tight text-[#331C0E] font-semibold text-left">
                More than photos..<br />
                A lifetime of{' '}
                <span className="font-script text-[1.28em] font-normal italic text-[#44220E] inline-block tracking-normal">
                  memories.
                </span>
              </h1>
            )}

            {/* Descriptive Subtext */}
            <p className="mt-5 text-lg sm:text-xl text-[#5F4532] font-normal max-w-xl leading-relaxed text-left">
              {isArabic 
                ? "احفظ، استرجع، وشارِك أغلى لحظات عائلتك وجذورك الإماراتية العريقة في مساحة رقمية خاصة وآمنة."
                : "Save, relive, and share your family's most precious moments — together."}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onStartWallet}
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#4A2E1B] hover:bg-[#341F12] text-[#FDFBF7] font-semibold rounded-full shadow-[0_4px_14px_rgba(74,46,27,0.28)] hover:shadow-[0_6px_20px_rgba(74,46,27,0.38)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-sm sm:text-base"
              >
                <span>{isArabic ? "ابدأ حفظ ذكرياتك" : "Start Your Memory Wallet"}</span>
                {isArabic ? (
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                ) : (
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>

              <button
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#EAE0CF]/80 hover:bg-[#E2D4BF] text-[#3B2314] font-bold rounded-full border border-[#D5C2A2] shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer text-sm sm:text-base font-arabic-serif"
              >
                <div className="w-6 h-6 rounded-full bg-[#8C482A] text-white flex items-center justify-center shadow-inner">
                  <span className="text-xs">▶</span>
                </div>
                <span>{isArabic ? "شاهد قصة الأثر (فيديو)" : "Watch the Story Film"}</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Side-by-Side Hero Polaroid Photos with Washi Tape & Botanical Sprig */}
          <div className="lg:col-span-7 relative flex justify-center items-center py-6">
            
            {/* Delicate Dried Botanical Sprig framing behind top right */}
            <div className="absolute -top-12 -right-4 sm:-right-8 z-0 pointer-events-none">
              <BotanicalSprig className="w-36 sm:w-44 h-64 sm:h-76 text-[#7D6040]" variant="right" />
            </div>

            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5 items-center">
              
              {/* Polaroid 1: Existing Emirati Family Album Photo */}
              <div 
                onClick={onViewHeroPhoto}
                className="relative w-full max-w-[360px] mx-auto cursor-pointer group transition-all duration-300 -rotate-2 hover:rotate-0 hover:scale-[1.03] hover:z-20"
              >
                <WashiTape 
                  className="-top-3 left-5" 
                  rotation={-10} 
                  width="w-20 sm:w-24" 
                  height="h-6 sm:h-7" 
                />
                <WashiTape 
                  className="-top-3 right-5" 
                  rotation={11} 
                  width="w-20 sm:w-24" 
                  height="h-6 sm:h-7" 
                />

                <div className="polaroid-frame p-3 sm:p-3.5 pb-7 sm:pb-8 rounded-[2px]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#2D1B0F] rounded-[1px] shadow-inner">
                    <img
                      src="/assets/images/hero_emirati_family_album_1794371486618.jpg"
                      alt={isArabic ? "عائلة إماراتية تتصفح ألبوم الذكريات" : "Emirati family gathered around memory album"}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#A67C4A]/10 mix-blend-multiply pointer-events-none" />
                  </div>

                  <div className="mt-3.5 sm:mt-4 text-center px-1">
                    <p className="font-script text-xl sm:text-2xl text-[#3A2213] tracking-wide inline-flex items-center gap-1.5">
                      <span>{isArabic ? "معاً.. دائماً وأبداً" : "Together... always"}</span>
                      <span className="text-lg sm:text-xl text-[#845F3B]">♡</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Polaroid 2: New Emirati Majlis Family Portrait beside it */}
              <div 
                onClick={onViewSecondHeroPhoto || onViewHeroPhoto}
                className="relative w-full max-w-[360px] mx-auto cursor-pointer group transition-all duration-300 rotate-2 sm:translate-y-4 hover:rotate-0 hover:scale-[1.03] hover:z-20"
              >
                <WashiTape 
                  className="-top-3 left-1/2 -translate-x-1/2" 
                  rotation={-4} 
                  width="w-24 sm:w-28" 
                  height="h-6 sm:h-7" 
                />

                <div className="polaroid-frame p-3 sm:p-3.5 pb-7 sm:pb-8 rounded-[2px]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#2D1B0F] rounded-[1px] shadow-inner">
                    <img
                      src="/assets/aistudio/IMG_2119_296e0458.jpeg"
                      alt={isArabic ? "عائلة إماراتية مجتمعة في المجلس التراثي" : "Emirati family portrait gathered in the traditional Majlis"}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#A67C4A]/8 mix-blend-multiply pointer-events-none" />
                  </div>

                  <div className="mt-3.5 sm:mt-4 text-center px-1">
                    <p className="font-script text-xl sm:text-2xl text-[#3A2213] tracking-wide inline-flex items-center gap-1.5">
                      <span>{isArabic ? "لمة أهلنا في المجلس" : "Our Majlis Family"}</span>
                      <span className="text-lg sm:text-xl text-[#845F3B]">♡</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Al Sadu traditional geometric woven border accent */}
      <div className="relative z-30 mt-6">
        <SaduPattern className="w-full h-3" />
      </div>

      {/* Torn Paper Divider at bottom */}
      <div className="relative -mb-16 z-20">
        <TornPaperEdge fillColor="#EFE4CF" className="w-full h-12 sm:h-16" />
      </div>
    </section>
  );
};
