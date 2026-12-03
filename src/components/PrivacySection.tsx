import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Lock,
  EyeOff,
  Users,
  HardDriveDownload,
  FileText,
} from 'lucide-react';
import { BotanicalSprig } from './BotanicalSprig';
import { FEATURE_GUIDES, FeaturePageId } from '../data/featureGuides';

interface PrivacySectionProps {
  onOpenPrivacyPolicy: () => void;
  onLearnMore: () => void;
  onViewPrivacyPhoto: () => void;
  onOpenFeature?: (id: FeaturePageId) => void;
  isArabic: boolean;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({
  onOpenPrivacyPolicy,
  onLearnMore,
  onViewPrivacyPhoto,
  onOpenFeature,
  isArabic,
}) => {
  const pillars = isArabic
    ? [
        {
          icon: Lock,
          title: 'تشفير تام من الطرف إلى الطرف',
          meta: 'AES-256 · TLS 1.3',
          desc: 'تُشفر الصور والتسجيلات الصوتية قبل حفظها؛ ولا يملك مفاتيح فك التشفير إلا أعضاء دائرة العائلة المخوّلون.',
        },
        {
          icon: EyeOff,
          title: 'خالٍ من الإعلانات وتدريب الذكاء الاصطناعي',
          meta: 'خصوصية مطلقة · غير مفهرس',
          desc: 'لا إعلانات، لا تتبع سلوكي، ولا تُستخدم ذكريات عائلتكم مطلقاً في تدريب أي نماذج أو فهرستها في محركات البحث.',
        },
        {
          icon: Users,
          title: 'حوكمة دقيقة لدوائر العائلة',
          meta: 'صلاحيات متدرجة · دعوات خاصة',
          desc: 'إدارة مرنة لأدوار أمناء الخزنة والمساهمين والقراء مع إمكانية مراجعة الوصول أو إلغاء الدعوات في أي لحظة.',
        },
        {
          icon: HardDriveDownload,
          title: 'ملكية كاملة وأرشفة بالدقة الأصلية',
          meta: 'جودة ١٠٠٪ · تصدير وحذف فوري',
          desc: 'تُحفظ كل صورة ومقطع صوتي بدقته الكاملة دون ضغط، مع حقكم الدائم في تصدير الأرشيف أو إتلافه نهائياً.',
        },
      ]
    : [
        {
          icon: Lock,
          title: 'End-to-End Family Encryption',
          meta: 'AES-256 · TLS 1.3',
          desc: 'Photographs, voice notes, and documents are encrypted in transit and at rest—accessible solely by invited family keyholders.',
        },
        {
          icon: EyeOff,
          title: 'Zero Ads & Zero AI Training',
          meta: 'Unindexed · Private Sanctuary',
          desc: 'No advertising pixels, no behavioral profiling, and an unconditional guarantee that family media never trains AI models.',
        },
        {
          icon: Users,
          title: 'Invite-Only Circle Governance',
          meta: 'Role Permissions · Instant Revoke',
          desc: 'Assign Custodian, Contributor, or Viewer access per family circle with full audit visibility and one-click access revocation.',
        },
        {
          icon: HardDriveDownload,
          title: 'Lossless Custody & Full Export',
          meta: 'Original Resolution · Anytime Purge',
          desc: 'Every heirloom is preserved at 100% native quality. Export your complete archive or trigger permanent erasure anytime.',
        },
      ];

  return (
    <section
      id="privacy"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="relative py-20 sm:py-28 bg-[#F6EFE3] overflow-hidden"
    >
      {/* Subtle parchment surface */}
      <div className="absolute inset-0 bg-parchment opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-18">
          <div className="text-xs sm:text-sm font-medium text-[#7D5D3E] mb-3">
            {isArabic
              ? 'الخصوصية وحماية البيانات · خزنة عائلية مشفرة · ميثاق الأمان'
              : 'Privacy & Data Stewardship · Zero-Knowledge Family Vault · Official Standard'}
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
              {isArabic ? 'خصوصيتكم.. أمانتنا' : 'Your Privacy, Our Priority'}
            </h2>

            <div className="h-[1px] w-12 sm:w-24 bg-[#A88863]/60 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#5F4532] leading-relaxed text-balance">
            {isArabic
              ? 'على خلاف منصات التواصل المفتوحة التي تتاجر ببيانات الأسر، صُمم «أثر ذكرى» كخزنة رقمية مستقلة تحفظ كرامة العائلة وإرثها تحت إشرافكم الكامل.'
              : 'Unlike public social platforms built on data monetization and algorithmic feeds, Athr Thakra serves as a sovereign digital vault governed entirely by your family.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Album Showcase Column */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            <div className="relative w-full max-w-[500px]">
              {/* Dried botanical sprig */}
              <div className="hidden sm:block absolute -bottom-10 -left-8 z-20 pointer-events-none">
                <BotanicalSprig className="w-28 h-56 text-[#7D6040]" variant="left" />
              </div>

              {/* Vintage Open Leather Album Container */}
              <button
                type="button"
                onClick={onViewPrivacyPhoto}
                className="w-full text-start cursor-pointer group select-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C482A] rounded-lg"
                aria-label={isArabic ? 'معاينة صورة الأرشيف العائلي' : 'Inspect family archive photo'}
              >
                <div className="relative p-2.5 sm:p-3 bg-[#382112] rounded-lg shadow-[0_18px_40px_rgba(45,24,12,0.28)] border border-[#27150A]">
                  {/* Book Spine Center Crease */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 bg-gradient-to-r from-[#201107] via-[#4D301D] to-[#201107] z-20" />

                  {/* Open Pages Spread */}
                  <div className="grid grid-cols-2 bg-[#F5EDE0] rounded-sm overflow-hidden border border-[#D9CDB8]">
                    {/* Portrait Page */}
                    <div className="p-3.5 sm:p-5 bg-gradient-to-r from-[#EDE3D2] to-[#FAF5E9] flex flex-col items-center justify-center border-r border-[#D9CBB2]">
                      <div className="relative aspect-[3/4] w-full max-w-[195px] overflow-hidden rounded-[2px] p-1.5 bg-[#FAF7EE] shadow-sm border border-[#D9CCB4]">
                        <img
                          src="/assets/images/memory_mother_child_1794371489015.jpg"
                          alt={
                            isArabic
                              ? 'الأم والطفل في الثوب الإماراتي الأصيل'
                              : 'Mother and child in traditional Emirati attire'
                          }
                          className="w-full h-full object-cover rounded-[1px] transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#A67C4A]/10 mix-blend-multiply pointer-events-none" />
                      </div>
                    </div>

                    {/* Seal & Custody Page */}
                    <div className="p-4 sm:p-6 bg-gradient-to-l from-[#EDE3D2] to-[#FAF5E9] flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 rounded-full border border-[#B89B74] bg-[#F2E7D3] flex items-center justify-center text-[#4A2E1B] mb-4 transition-transform duration-200 group-hover:scale-105">
                        <ShieldCheck className="w-6 h-6 text-[#8C482A]" />
                      </div>

                      <p
                        className={`text-base sm:text-xl text-[#3A2213] font-bold leading-snug ${
                          isArabic ? 'font-arabic-serif' : 'font-serif'
                        }`}
                      >
                        {isArabic ? (
                          <>
                            ذكرياتكم..
                            <br />
                            بأمانكم وتحت إشرافكم.
                          </>
                        ) : (
                          <>
                            Your memories.
                            <br />
                            Your custody.
                          </>
                        )}
                      </p>

                      <div className="mt-3 w-12 h-[1px] bg-[#B89B74]" />

                      <span className="mt-3 text-[11px] sm:text-xs font-medium text-[#7A5B3E]">
                        {isArabic ? 'أرشيف عائلي خاص ومشفر' : 'Private Encrypted Archive'}
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              <p className="mt-3.5 text-center text-xs text-[#7D5D3E]">
                {isArabic
                  ? 'انقر على الألبوم لمعاينة تفاصيل الحفظ · تخزين سحابي آمن بدقة كاملة'
                  : 'Click the album to inspect archival preview · Full-resolution encrypted custody'}
              </p>
            </div>
          </div>

          {/* Security Specifications & Actions Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-start space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={index}
                    className="p-5 bg-[#FAF7EE] rounded-xl border border-[#DFD2BA] flex flex-col gap-2.5 transition-colors hover:border-[#C5AF89]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-lg bg-[#EFE4CF] border border-[#E0CFAF] flex items-center justify-center text-[#8C482A] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium text-[#826347] tabular-nums">
                        {pillar.meta}
                      </span>
                    </div>

                    <h3
                      className={`text-base sm:text-lg font-bold text-[#381F10] ${
                        isArabic ? 'font-arabic-serif' : 'font-serif'
                      }`}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5F4532] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="w-full pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenPrivacyPolicy}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#3B2314] hover:bg-[#2A180D] text-[#FAF5EB] font-semibold rounded-lg shadow-sm transition-colors cursor-pointer text-sm whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-[#E0C097]" />
                <span>
                  {isArabic ? 'استعراض وثيقة الخصوصية ومعايير الأمان' : 'Read Privacy Charter & Security Policy'}
                </span>
                {isArabic ? (
                  <ArrowLeft className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-[#EAE0CF] text-[#4A2E1B] font-semibold rounded-lg border border-[#C5AF89] transition-colors cursor-pointer text-sm whitespace-nowrap"
              >
                <span>{isArabic ? 'أسئلة الأمان الشائعة' : 'Security FAQ'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Direct Links to the 5 Interactive Feature Pages */}
        {onOpenFeature && (
          <div className="mt-14 pt-8 border-t border-[#E1D4BC]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div>
                <div className="text-xs font-semibold text-[#8C482A]">
                  {isArabic ? 'صفحات الميزات الإرشادية' : 'Step-by-Step Feature Pages'}
                </div>
                <h3
                  className={`text-lg sm:text-xl font-bold text-[#381F10] mt-0.5 ${
                    isArabic ? 'font-arabic-serif' : 'font-serif'
                  }`}
                >
                  {isArabic
                    ? 'اكتشف كيف تستخدم كل ميزة في أثر ذكرى'
                    : 'Explore How Every Feature Works'}
                </h3>
              </div>
              <span className="text-xs text-[#7D5D3E]">
                {isArabic
                  ? 'اختر أي صفحة لفتح الدليل التفاعلي'
                  : 'Select any page to open its interactive guide'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {FEATURE_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => onOpenFeature(guide.id)}
                  className="group text-start p-3.5 bg-[#FAF7EE] hover:bg-[#EFE4CF] border border-[#DFD2BA] hover:border-[#C2A478] rounded-xl transition-colors cursor-pointer flex flex-col justify-between gap-2"
                >
                  <span className="font-mono text-[11px] font-bold text-[#8C482A] tabular-nums">
                    {guide.index}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#381F10] leading-snug">
                      {isArabic ? guide.shortTitleAr : guide.shortTitleEn}
                    </span>
                    {isArabic ? (
                      <ArrowLeft className="w-3.5 h-3.5 text-[#8C482A] shrink-0 transition-transform group-hover:-translate-x-0.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[#8C482A] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
