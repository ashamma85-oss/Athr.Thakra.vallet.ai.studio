import React from 'react';
import { WashiTape } from './WashiTape';
import { UaeSkyline } from './UaeSkyline';
import { SaduPattern } from './SaduPattern';

interface CtaBannerProps {
  onStartWallet: () => void;
  onOpenContact?: () => void;
  isArabic: boolean;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  onStartWallet,
  onOpenContact,
  isArabic,
}) => {
  return (
    <section className="relative pt-8 pb-14 bg-[#EFE3CD] overflow-hidden">
      {/* Background parchment texture */}
      <div className="absolute inset-0 bg-parchment opacity-40 pointer-events-none" />

      {/* UAE Skyline silhouette layered across the background of this banner */}
      <div className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none">
        <UaeSkyline opacity={0.35} className="w-full h-28 sm:h-36 text-[#8C6B46]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Torn Kraft Paper Banner */}
        <div 
          onClick={onStartWallet}
          className="relative inline-block mx-auto cursor-pointer group transition-transform duration-300 hover:scale-[1.01]"
        >
          {/* Corner Washi Tape Strips */}
          <WashiTape
            className="-top-2.5 left-6 sm:left-10"
            rotation={-6}
            width="w-20 sm:w-24"
            height="h-5 sm:h-6"
          />
          <WashiTape
            className="-top-2.5 right-6 sm:right-10"
            rotation={7}
            width="w-20 sm:w-24"
            height="h-5 sm:h-6"
          />

          {/* Banner Body (Thinner and more compact) */}
          <div className="bg-[#E4CFA5] px-6 sm:px-10 py-3.5 sm:py-4.5 rounded-[2px] shadow-[0_6px_16px_rgba(60,35,20,0.15)] border border-[#CBB080] relative">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.7),transparent)]" />

            <div className="relative z-10 flex flex-col items-center justify-center">
              <p className={`${isArabic ? 'font-arabic-script' : 'font-script'} text-2xl sm:text-3xl lg:text-[38px] text-[#3A2010] tracking-wide inline-flex items-center gap-2.5 select-none`}>
                <span>{isArabic ? "ابدأ أثر ذكراك اليوم" : "Start your Memory Wallet today"}</span>
                <span className="text-2xl sm:text-3xl text-[#7A5636]">♡</span>
              </p>

              {/* Hand-drawn underline stroke */}
              <div className="mt-2 sm:mt-3 w-48 sm:w-72 h-3">
                <svg viewBox="0 0 240 12" fill="none" className="w-full text-[#6E4B2F]">
                  <path 
                    d="M4,7 Q120,2 236,7" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                  />
                </svg>
              </div>

              <span className="mt-3 text-xs sm:text-sm font-arabic-sans font-bold text-[#654A32] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {isArabic ? "انقر لفتح خزنة العائلة المجانية الآن ←" : "Click to open your free family vault →"}
              </span>
            </div>
          </div>

        </div>

        {onOpenContact && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FAF7EE]/90 hover:bg-[#FAF7EE] text-[#3B2314] text-xs sm:text-sm font-semibold rounded-full border border-[#C9B390] shadow-xs transition-colors cursor-pointer"
            >
              <span>
                {isArabic
                  ? 'أرسل بطاقة بريدية أو وقّع في مجلس التواصل التفاعلي'
                  : 'Send a Heritage Postcard & Visit Our Interactive Contact Page'}
              </span>
              <span aria-hidden="true">{isArabic ? '←' : '→'}</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
