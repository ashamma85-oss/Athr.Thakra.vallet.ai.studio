import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Lock, KeyRound, FileText, Download, Check, Users, Trash2 } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

type PolicyTab = 'charter' | 'architecture' | 'rights';

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
  isArabic,
}) => {
  const [activeTab, setActiveTab] = useState<PolicyTab>('charter');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadCharter = () => {
    const content = isArabic
      ? [
          'وثيقة الخصوصية وحماية البيانات — أثر ذكرى (Memory Wallet)',
          '====================================================',
          '١. ملكية البيانات: جميع الصور والتسجيلات الصوتية والوثائق مملوكة حصرياً للعائلة.',
          '٢. التشفير التام: تشفير AES-256 أثناء التخزين و TLS 1.3 أثناء النقل.',
          '٣. سياسة عدم التتبع: لا إعلانات، لا بيع للبيانات، ولا استخدام في تدريب نماذج الذكاء الاصطناعي.',
          '٤. الدوائر المغلقة: الوصول مقتصر على الأعضاء المدعوين برمز العائلة مع صلاحيات قابلة للإلغاء.',
          '٥. حقوق التصدير والحذف: يمكنك تصدير كامل الأرشيف بالدقة الأصلية أو حذفه نهائياً في أي وقت.',
        ].join('\n\n')
      : [
          'Privacy Charter & Security Architecture — Athr Thakra (Memory Wallet)',
          '====================================================================',
          '1. Absolute Family Ownership: All photos, voice memos, and stories belong exclusively to your family.',
          '2. End-to-End Encryption: AES-256 encryption at rest and TLS 1.3 in transit with private circle keys.',
          '3. Zero Monetization & Zero AI Scraping: Strictly ad-free, never indexed, and never used for AI training.',
          '4. Invite-Only Governance: Access restricted to verified family members with granular Custodian, Contributor, and Viewer roles.',
          '5. Full Portability & Erasure: Export your entire lossless archive or trigger permanent cryptographic deletion anytime.',
        ].join('\n\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isArabic ? 'athr-thakra-privacy-charter-ar.txt' : 'athr-thakra-privacy-charter-en.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        className="relative z-10 w-full max-w-3xl bg-[#FAF6ED] rounded-xl shadow-2xl border border-[#D4C4A8] overflow-hidden max-h-[90vh] flex flex-col text-start"
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#E5D9C3] bg-[#F3EAD8] flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[#7B5A3C] mb-1">
              {isArabic
                ? 'وثيقة رسمية · التحديث الأخير ٢٠٢٦ · معايير الأمان العائلي'
                : 'Official Charter · Updated 2026 · Family Vault Standards'}
            </div>
            <h3
              id="privacy-modal-title"
              className={`text-2xl sm:text-3xl font-bold text-[#381F10] ${isArabic ? 'font-arabic-serif' : 'font-serif'}`}
            >
              {isArabic ? 'وثيقة الخصوصية وأمان الخزنة' : 'Privacy Charter & Security Policy'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#5E3E26] hover:bg-[#E7DAC3] transition-colors cursor-pointer shrink-0"
            aria-label={isArabic ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 sm:px-8 py-3 bg-[#F6EFE1] border-b border-[#E5D9C3]">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0CC] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('charter')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'charter'
                  ? 'bg-[#FAF6ED] text-[#381F10] shadow-xs'
                  : 'text-[#664A32] hover:text-[#381F10]'
              }`}
            >
              {isArabic ? 'ميثاق الخصوصية' : 'Privacy Charter'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'bg-[#FAF6ED] text-[#381F10] shadow-xs'
                  : 'text-[#664A32] hover:text-[#381F10]'
              }`}
            >
              {isArabic ? 'البنية الأمنية' : 'Security Architecture'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('rights')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'rights'
                  ? 'bg-[#FAF6ED] text-[#381F10] shadow-xs'
                  : 'text-[#664A32] hover:text-[#381F10]'
              }`}
            >
              {isArabic ? 'حقوق العائلة والبيانات' : 'Data Rights & Legacy'}
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#4B3220] leading-relaxed">
          {activeTab === 'charter' && (
            <div className="space-y-6">
              <p className="text-sm sm:text-base text-[#543925]">
                {isArabic
                  ? 'أُنشئت منصة «أثر ذكرى» على مبدأ جوهري لا يقبل المساومة: ذكريات عائلتكم وصورها الخاصة وتسجيلاتها الصوتية هي إرث شخصي صرف، وليست مادة إعلانية أو بيانات لتغذية الخوارزميات.'
                  : 'Athr Thakra (Memory Wallet) is engineered around one non-negotiable commitment: your family’s photographs, oral histories, and heirloom documents belong solely to your household—never to advertisers, brokers, or automated scrapers.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-[#F4ECDD] rounded-lg border border-[#DECFAF] space-y-2">
                  <div className="flex items-center gap-2 text-[#8C482A] font-bold text-sm">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? '٠١. خالٍ من الإعلانات والتتبع' : '01. Strictly Ad-Free & Untracked'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C412D]">
                    {isArabic
                      ? 'لا نستخدم ملفات تتبع إعلانية أو وسطاء بيانات. تصفحكم لألبومات العائلة يبقى بعيداً تماماً عن ملفات التعريف التسويقية.'
                      : 'No third-party ad pixels, behavioral profiling, or cross-site tracking cookies ever run inside your family vault.'}
                  </p>
                </div>

                <div className="p-5 bg-[#F4ECDD] rounded-lg border border-[#DECFAF] space-y-2">
                  <div className="flex items-center gap-2 text-[#8C482A] font-bold text-sm">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? '٠٢. حظر تدريب الذكاء الاصطناعي' : '02. Zero AI Training Pledge'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C412D]">
                    {isArabic
                      ? 'صور عائلتكم وأصوات الأجداد لا تُستخدم مطلقاً في تدريب أي نماذج ذكاء اصطناعي عامة أو خاصة، ولا تُفهرس في محركات البحث.'
                      : 'Family portraits and elder voice recordings are never scanned, indexed by search engines, or used to train machine learning models.'}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E5D9C3]">
                <h4 className="font-bold text-sm sm:text-base text-[#381F10] mb-2">
                  {isArabic ? 'الامتثال لحماية البيانات الشخصية' : 'Regulatory & Privacy Alignment'}
                </h4>
                <p className="text-xs sm:text-sm text-[#5C412D]">
                  {isArabic
                    ? 'تلتزم المنصة بأعلى معايير الخصوصية المتوافقة مع المرسوم بقانون اتحادي بشأن حماية البيانات الشخصية في دولة الإمارات العربية المتحدة والمعايير الدولية لحفظ الخصوصية العائلية.'
                    : 'Our data stewardship aligns with the UAE Federal Decree-Law on Personal Data Protection and international privacy-by-design standards, ensuring clear consent and full custody.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F4ECDD] rounded-lg border border-[#DECFAF]">
                  <div className="text-xs text-[#7B5A3C] mb-1">{isArabic ? 'التشفير أثناء التخزين' : 'Encryption at Rest'}</div>
                  <div className="font-mono text-base font-bold text-[#381F10] tabular-nums">AES-256-GCM</div>
                </div>
                <div className="p-4 bg-[#F4ECDD] rounded-lg border border-[#DECFAF]">
                  <div className="text-xs text-[#7B5A3C] mb-1">{isArabic ? 'تشفير النقل' : 'Transport Security'}</div>
                  <div className="font-mono text-base font-bold text-[#381F10] tabular-nums">TLS 1.3</div>
                </div>
                <div className="p-4 bg-[#F4ECDD] rounded-lg border border-[#DECFAF]">
                  <div className="text-xs text-[#7B5A3C] mb-1">{isArabic ? 'جودة الأرشفة' : 'Archival Fidelity'}</div>
                  <div className="font-mono text-base font-bold text-[#381F10] tabular-nums">100% Lossless</div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#381F10] font-bold text-sm sm:text-base mb-3">
                  <Users className="w-4 h-4 text-[#8C482A]" />
                  <span>{isArabic ? 'مصفوفة صلاحيات دائرة العائلة' : 'Family Circle Access Governance'}</span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#DECFAF]">
                  <table className="w-full text-xs sm:text-sm text-start border-collapse">
                    <thead className="bg-[#EFE4CE] text-[#381F10]">
                      <tr>
                        <th className="py-2.5 px-4 font-bold text-start">{isArabic ? 'الدور العائلي' : 'Role'}</th>
                        <th className="py-2.5 px-4 font-bold text-start">{isArabic ? 'إضافة ذكريات' : 'Add & Curate'}</th>
                        <th className="py-2.5 px-4 font-bold text-start">{isArabic ? 'إدارة الدعوات' : 'Manage Invites'}</th>
                        <th className="py-2.5 px-4 font-bold text-start">{isArabic ? 'التصدير والحذف' : 'Export & Purge'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5D9C3] bg-[#FCF9F2]">
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-[#381F10]">
                          {isArabic ? 'أمين الخزنة (الوالدان / المؤسس)' : 'Vault Custodian'}
                        </td>
                        <td className="py-2.5 px-4 text-[#2F5E38] font-medium">{isArabic ? 'كامل الصلاحية' : 'Full Access'}</td>
                        <td className="py-2.5 px-4 text-[#2F5E38] font-medium">{isArabic ? 'دعوة وإلغاء فوري' : 'Approve & Revoke'}</td>
                        <td className="py-2.5 px-4 text-[#2F5E38] font-medium">{isArabic ? 'مسموح' : 'Authorized'}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-[#381F10]">
                          {isArabic ? 'مساهم عائلي (الأبناء / الأجداد)' : 'Family Contributor'}
                        </td>
                        <td className="py-2.5 px-4 text-[#2F5E38] font-medium">{isArabic ? 'رفع الصور والصوت' : 'Upload & Annotate'}</td>
                        <td className="py-2.5 px-4 text-[#7B5A3C]">{isArabic ? 'باقتراح للأمين' : 'Request Only'}</td>
                        <td className="py-2.5 px-4 text-[#7B5A3C]">{isArabic ? 'تصدير شخصي' : 'Personal Copies'}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-[#381F10]">
                          {isArabic ? 'قارئ مدعو (الأقارب)' : 'Invited Viewer'}
                        </td>
                        <td className="py-2.5 px-4 text-[#7B5A3C]">{isArabic ? 'تصفح فقط' : 'Read-Only'}</td>
                        <td className="py-2.5 px-4 text-[#7B5A3C]">{isArabic ? 'غير متاح' : 'Restricted'}</td>
                        <td className="py-2.5 px-4 text-[#7B5A3C]">{isArabic ? 'غير متاح' : 'Restricted'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rights' && (
            <div className="space-y-5">
              <div className="p-5 bg-[#F4ECDD] rounded-lg border border-[#DECFAF] flex items-start gap-3.5">
                <KeyRound className="w-5 h-5 text-[#8C482A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#381F10]">
                    {isArabic ? 'استمرارية الإرث وتعيين أمين بديل' : 'Generational Legacy & Custodian Succession'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C412D] mt-1">
                    {isArabic
                      ? 'يمكن لأمين الخزنة تعيين وريث رقمي موثق من أفراد الأسرة لضمان استمرار الوصول إلى الأرشيف العائلي عبر العقود دون انقطاع.'
                      : 'Vault Custodians may designate trusted family successors so the family archive transfers smoothly across generations without lockouts.'}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#F4ECDD] rounded-lg border border-[#DECFAF] flex items-start gap-3.5">
                <Lock className="w-5 h-5 text-[#8C482A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#381F10]">
                    {isArabic ? 'قابلية النقل والتصدير غير المشروط' : 'Unconditional Archive Export'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C412D] mt-1">
                    {isArabic
                      ? 'لا نحتجز ذكرياتكم أبداً. يمكنكم في أي لحظة تحميل نسخة كاملة من الصور الأصلية والتسجيلات الصوتية والبيانات الوصفية.'
                      : 'Your memories are never locked in. Download a complete package of original-resolution media, audio recordings, and story captions anytime.'}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#F4ECDD] rounded-lg border border-[#DECFAF] flex items-start gap-3.5">
                <Trash2 className="w-5 h-5 text-[#8C482A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#381F10]">
                    {isArabic ? 'الحذف النهائي والتطهير التشفيري' : 'Permanent Cryptographic Erasure'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C412D] mt-1">
                    {isArabic
                      ? 'عند طلب حذف أي ذكرى أو إغلاق الخزنة، يتم إتلاف الملفات ومفاتيح التشفير نهائياً من الخوادم والنسخ الاحتياطية وفق جدول زمني موثق.'
                      : 'Deleting an item or closing your vault permanently purges the encrypted files and destroys associated access keys.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 bg-[#F3EAD8] border-t border-[#E5D9C3] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDownloadCharter}
            className="inline-flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-[#E7DAC3] text-[#4A2E1B] border border-[#BDA889] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4 text-[#2F5E38]" />
                <span>{isArabic ? 'تم تحميل الوثيقة' : 'Charter Downloaded'}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{isArabic ? 'تحميل نسخة من الوثيقة' : 'Download Charter Copy'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer"
          >
            {isArabic ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
