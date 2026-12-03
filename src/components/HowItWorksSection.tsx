import React from 'react';
import { BotanicalSprig } from './BotanicalSprig';

interface HowItWorksSectionProps {
  isArabic: boolean;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ isArabic }) => {
  return (
    <section id="how-it-works" className="relative pt-20 sm:pt-28 pb-20 bg-[#EFE4CF] overflow-hidden">
      {/* Background grain texture */}
      <div className="absolute inset-0 bg-parchment opacity-40 pointer-events-none" />

      {/* Dried floral sprig resting on border */}
      <div className="absolute -left-6 top-16 sm:top-12 z-10 pointer-events-none">
        <BotanicalSprig className="w-32 sm:w-44 h-64 sm:h-80 text-[#7D6040]" variant="left" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Decorative Lines */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 mb-14 sm:mb-20">
          <div className="h-[1px] w-16 sm:w-32 bg-[#A88863]/60 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
          </div>
          
          <h2 className="font-arabic-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#381F10] tracking-tight text-center">
            {isArabic ? "كيف يعمل أثر ذكرى؟" : "How It Works"}
          </h2>
          
          <div className="h-[1px] w-16 sm:w-32 bg-[#A88863]/60 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
          </div>
        </div>

        {/* 3 Step Process Grid with Connecting Dashed Arcs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 relative items-start">

          {/* Curved dashed arrow between Step 1 and Step 2 (visible on desktop) */}
          <div className={`hidden md:block absolute ${isArabic ? 'right-[28%] -scale-x-100' : 'left-[28%]'} top-16 w-[14%] z-20 pointer-events-none`}>
            <svg viewBox="0 0 120 40" fill="none" className="w-full text-[#937554]">
              <path 
                d="M5,35 Q60,-15 112,22" 
                stroke="currentColor" 
                strokeWidth="1.6" 
                strokeDasharray="4 4" 
                strokeLinecap="round"
              />
              <path 
                d="M102,15 L112,22 L110,10" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Curved dashed arrow between Step 2 and Step 3 (visible on desktop) */}
          <div className={`hidden md:block absolute ${isArabic ? 'right-[62%] -scale-x-100' : 'left-[62%]'} top-16 w-[14%] z-20 pointer-events-none`}>
            <svg viewBox="0 0 120 40" fill="none" className="w-full text-[#937554]">
              <path 
                d="M5,35 Q60,-15 112,22" 
                stroke="currentColor" 
                strokeWidth="1.6" 
                strokeDasharray="4 4" 
                strokeLinecap="round"
              />
              <path 
                d="M102,15 L112,22 L110,10" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Step 1: احفظ (Save) */}
          <div className="flex flex-col items-center text-center relative group">
            <div className="w-8 h-8 rounded-full bg-[#E8D7B8] text-[#55381F] border border-[#C5AF89] flex items-center justify-center font-serif text-sm font-bold shadow-sm mb-3">
              {isArabic ? "١" : "1"}
            </div>

            <div className="relative w-40 h-28 sm:w-44 sm:h-32 bg-[#E1CEAC] rounded-sm shadow-[0_4px_10px_rgba(60,35,20,0.12)] border border-[#CDB58E] flex items-center justify-center mb-5 transition-transform group-hover:scale-105 duration-300">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.6),transparent)]" />
              
              {/* Photo album icon */}
              <div className="text-[#4E311B]">
                <svg width="56" height="56" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="10" y="8" width="38" height="34" rx="2" className="opacity-50" transform="rotate(-6 29 25)" />
                  <rect x="14" y="16" width="42" height="36" rx="2" fill="#EBDCBE" />
                  <circle cx="27" cy="27" r="4" fill="currentColor" stroke="none" />
                  <path d="M18,46 L30,34 L38,41 L47,31 L54,44" fill="none" strokeWidth="2.2" />
                </svg>
              </div>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#381F10] mb-2 tracking-tight">
              {isArabic ? "احفظ (Save)" : "Save Your Memories"}
            </h3>
            <p className="text-sm sm:text-base text-[#614936] max-w-xs leading-relaxed">
              {isArabic 
                ? "قم برفع صور العائلة، التسجيلات الصوتية، والمحطات التاريخية في خزنتك الخاصة." 
                : "Upload photos, videos, and stories in your private vault."}
            </p>
          </div>

          {/* Step 2: صنها بأمان (Keep Safe) */}
          <div className="flex flex-col items-center text-center relative group">
            <div className="w-8 h-8 rounded-full bg-[#E8D7B8] text-[#55381F] border border-[#C5AF89] flex items-center justify-center font-serif text-sm font-bold shadow-sm mb-3">
              {isArabic ? "٢" : "2"}
            </div>

            <div className="relative w-40 h-28 sm:w-44 sm:h-32 bg-[#E1CEAC] rounded-sm shadow-[0_4px_10px_rgba(60,35,20,0.12)] border border-[#CDB58E] flex items-center justify-center mb-5 transition-transform group-hover:scale-105 duration-300">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.6),transparent)]" />
              
              {/* Padlock icon with heart */}
              <div className="text-[#4E311B]">
                <svg width="48" height="54" viewBox="0 0 54 62" fill="currentColor">
                  <path 
                    d="M14,24 L14,14 C14,6.8 19.8,1 27,1 C34.2,1 40,6.8 40,14 L40,24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                  />
                  <rect x="6" y="22" width="42" height="38" rx="6" fill="currentColor" />
                  <path 
                    d="M27,45 C27,45 22,41 20.5,37.5 C19,34 22,32 24.5,34 C26,35.2 27,36.5 27,36.5 C27,36.5 28,35.2 29.5,34 C32,32 35,34 33.5,37.5 C32,41 27,45 27,45 Z" 
                    fill="#E1CEAC" 
                  />
                </svg>
              </div>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#381F10] mb-2 tracking-tight">
              {isArabic ? "صنها بأمان (Keep Safe)" : "Keep Them Safe"}
            </h3>
            <p className="text-sm sm:text-base text-[#614936] max-w-xs leading-relaxed">
              {isArabic 
                ? "ذكرياتك محمية بخصوصية تامة لتبقى للأجيال القادمة." 
                : "Your memories are always secure and private."}
            </p>
          </div>

          {/* Step 3: شارك الأثر (Share) */}
          <div className="flex flex-col items-center text-center relative group">
            <div className="w-8 h-8 rounded-full bg-[#E8D7B8] text-[#55381F] border border-[#C5AF89] flex items-center justify-center font-serif text-sm font-bold shadow-sm mb-3">
              {isArabic ? "٣" : "3"}
            </div>

            <div className="relative w-40 h-28 sm:w-44 sm:h-32 bg-[#E1CEAC] rounded-sm shadow-[0_4px_10px_rgba(60,35,20,0.12)] border border-[#CDB58E] flex items-center justify-center mb-5 transition-transform group-hover:scale-105 duration-300">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.6),transparent)]" />
              
              {/* Family silhouettes icon */}
              <div className="text-[#4E311B]">
                <svg width="56" height="52" viewBox="0 0 60 52" fill="currentColor">
                  <circle cx="16" cy="18" r="7" />
                  <path d="M5,45 C5,35 11,30 20,30 C22,30 24,30.5 25.5,31.5 C24,35 24,40 24,45 Z" />
                  
                  <circle cx="31" cy="14" r="8.5" />
                  <path d="M18,48 C18,36 24,30 31,30 C38,30 44,36 44,48 Z" />

                  <circle cx="45" cy="19" r="6.8" />
                  <path d="M37,45 C37,40 37,35 35.5,31.5 C37,30.5 39,30 41,30 C49,30 55,35 55,45 Z" />
                </svg>
              </div>
            </div>

            <h3 className="font-arabic-serif text-xl sm:text-2xl font-bold text-[#381F10] mb-2 tracking-tight">
              {isArabic ? "شارك الأثر (Share)" : "Share the Joy"}
            </h3>
            <p className="text-sm sm:text-base text-[#614936] max-w-xs leading-relaxed">
              {isArabic 
                ? "شارك قصص الأجداد والأحفاد بكل سهولة مع العائلة والأحباء." 
                : "Easily share with family and loved ones."}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
