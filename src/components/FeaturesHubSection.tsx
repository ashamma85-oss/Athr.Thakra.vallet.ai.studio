import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Users,
  Video,
  LayoutGrid,
  ShieldCheck,
} from 'lucide-react';
import { FEATURE_GUIDES, FeaturePageId } from '../data/featureGuides';

interface FeaturesHubSectionProps {
  isArabic: boolean;
  onSelectFeature: (id: FeaturePageId) => void;
  onJumpToPrivacy: () => void;
}

const FEATURE_ICONS: Record<FeaturePageId, React.ComponentType<{ className?: string }>> = {
  'digital-album': BookOpen,
  'family-sharing': Users,
  'video-uploads': Video,
  'custom-walls': LayoutGrid,
  'private-vault': ShieldCheck,
};

export const FeaturesHubSection: React.FC<FeaturesHubSectionProps> = ({
  isArabic,
  onSelectFeature,
  onJumpToPrivacy,
}) => {
  const topGuides = FEATURE_GUIDES.slice(0, 2);
  const bottomGuides = FEATURE_GUIDES.slice(2, 5);

  return (
    <section
      id="features"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="scroll-mt-20 relative py-20 sm:py-24 bg-[#F5EEE3] border-t border-[#E4D7C4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="text-xs sm:text-sm font-medium text-[#7D5D3E] mb-3">
            {isArabic
              ? 'أدلة الميزات التفاعلية · ٥ صفحات إرشادية · خطوة بخطوة'
              : 'Interactive Feature Guides · 5 Dedicated Pages · Step-by-Step'}
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-7 mb-4">
            <div className="h-[1px] w-12 sm:w-24 bg-[#A88863]/60 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
            </div>

            <h2
              className={`text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#381F10] tracking-tight leading-tight text-balance ${
                isArabic ? 'font-arabic-serif' : 'font-serif'
              }`}
            >
              {isArabic ? 'استكشف ميزات أثر ذكرى' : 'Explore Our 5 Feature Guides'}
            </h2>

            <div className="h-[1px] w-12 sm:w-24 bg-[#A88863]/60 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#5F4532] leading-relaxed text-balance">
            {isArabic
              ? 'تعلّم كيف تنشئ ألبومك الرقمي، وتشاركه مع العائلة والأصدقاء، وترفع فيديوهاتك الخاصة، وتصمّم جدران ذكرياتك، وتحمي إرثك بأمان.'
              : 'Learn how to build a digital album, share privately with family and friends, upload your own videos, design custom memory walls, and protect your legacy.'}
          </p>
        </div>

        {/* Row 1: Two Featured Large Cards (01 & 02) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {topGuides.map((guide) => {
            const Icon = FEATURE_ICONS[guide.id];
            return (
              <article
                key={guide.id}
                className="group bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#C2A478]"
              >
                <button
                  type="button"
                  onClick={() => onSelectFeature(guide.id)}
                  className="text-start flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C482A]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8D9C5]">
                    <img
                      src={guide.coverImage}
                      alt={isArabic ? guide.coverAltAr : guide.coverAltEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24160C]/70 via-[#24160C]/15 to-transparent" />
                    <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-[#FAF3E8]">
                      <span className="font-mono text-xs tracking-wider opacity-90 tabular-nums">
                        {guide.index} · {isArabic ? guide.categoryAr : guide.categoryEn}
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#FFFDF9]/15 backdrop-blur-xs border border-[#FFFDF9]/25 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#F3DEC0]" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="text-xs text-[#826347] mb-2">
                        {isArabic ? guide.readTimeAr : guide.readTimeEn}
                      </div>
                      <h3
                        className={`text-xl sm:text-2xl font-bold text-[#381F10] leading-snug text-balance ${
                          isArabic ? 'font-arabic-serif' : 'font-serif'
                        }`}
                      >
                        {isArabic ? guide.titleAr : guide.titleEn}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#5F4532] leading-relaxed">
                        {isArabic ? guide.subtitleAr : guide.subtitleEn}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFE5D5] flex items-center justify-between text-sm font-semibold text-[#8C482A]">
                      <span>{isArabic ? 'افتح صفحة الدليل التفاعلي' : 'Open Feature Guide'}</span>
                      {isArabic ? (
                        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                      ) : (
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      )}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Row 2: Three Cards (03, 04, 05) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bottomGuides.map((guide) => {
            const Icon = FEATURE_ICONS[guide.id];
            return (
              <article
                key={guide.id}
                className="group bg-[#FFFDF9] border border-[#DFD2BA] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#C2A478]"
              >
                <button
                  type="button"
                  onClick={() => onSelectFeature(guide.id)}
                  className="text-start flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C482A]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8D9C5]">
                    <img
                      src={guide.coverImage}
                      alt={isArabic ? guide.coverAltAr : guide.coverAltEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24160C]/70 via-[#24160C]/15 to-transparent" />
                    <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between text-[#FAF3E8]">
                      <span className="font-mono text-xs tracking-wider opacity-90 tabular-nums">
                        {guide.index} · {isArabic ? guide.categoryAr : guide.categoryEn}
                      </span>
                      <span className="w-7 h-7 rounded-md bg-[#FFFDF9]/15 backdrop-blur-xs border border-[#FFFDF9]/25 flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5 text-[#F3DEC0]" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#826347] mb-1.5">
                        {isArabic ? guide.readTimeAr : guide.readTimeEn}
                      </div>
                      <h3
                        className={`text-lg sm:text-xl font-bold text-[#381F10] leading-snug text-balance ${
                          isArabic ? 'font-arabic-serif' : 'font-serif'
                        }`}
                      >
                        {isArabic ? guide.titleAr : guide.titleEn}
                      </h3>
                      <p className="mt-2 text-sm text-[#5F4532] leading-relaxed">
                        {isArabic ? guide.subtitleAr : guide.subtitleEn}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#EFE5D5] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#8C482A]">
                      <span>{isArabic ? 'افتح الصفحة' : 'Open Guide'}</span>
                      {isArabic ? (
                        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                      ) : (
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      )}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Link Bridge to the Existing Privacy & Security Features Section */}
        <div className="mt-10 pt-6 border-t border-[#E2D4BD] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5F4532]">
          <p className="text-center sm:text-start">
            {isArabic
              ? 'جميع الميزات الخمس محمية بمعايير الخصوصية والتشفير العائلي الموضحة أدناه.'
              : 'All 5 features operate inside the encrypted, ad-free family privacy architecture detailed directly below.'}
          </p>
          <button
            type="button"
            onClick={onJumpToPrivacy}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#3B2314] border border-[#C9B390] bg-[#FAF7EE] hover:bg-[#EFE4CF] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-[#8C482A]" />
            <span>{isArabic ? 'الانتقال إلى الخصوصية والأمان' : 'View Privacy & Security Details'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
