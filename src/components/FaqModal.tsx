import React, { useState } from 'react';
import { X, ChevronDown, HelpCircle, Shield, Archive, Users, Printer } from 'lucide-react';
import { WashiTape } from './WashiTape';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

const FAQ_ITEMS_AR = [
  {
    q: "كيف يحافظ «أثر ذكرى» على خصوصية صور وأسرار عائلتنا؟",
    a: "جميع الصور، التسجيلات الصوتية، والوثائق التاريخية المحفوظة في «أثر ذكرى» مشفرة بتقنية التشفير التام (End-to-End Encryption). لا يمكن لأي طرف خارجي أو خوارزمية ذكاء اصطناعي الوصول إلى خزينتكم؛ فالمساحة خاصة تماماً ومقصورة فقط على من تدعونهم برمز العائلة السري.",
    icon: Shield,
  },
  {
    q: "هل يمكننا مسح الصور الورقية القديمة وشرائح الأفلام (السلايدز)؟",
    a: "نعم بكل تأكيد! يتيح لك التطبيق مسح الألبومات الورقية والصور القديمة مع معالجة ذكية تحسن تباين الألوان وتزيل الخدوش مع الحفاظ على روح الصورة التاريخية والأصالة الإماراتية.",
    icon: Archive,
  },
  {
    q: "كيف يستطيع كبار السن والأجداد المشاركة دون تعقيدات تقنية؟",
    a: "صممنا واجهة «أثر ذكرى» لتكون سهلة وبديهية للغاية. يمكن للجد أو الوالدة تسجيل ذكرياتهم وحكاياتهم الشفهية بلمسة زر واحدة عبر الصوت، دون الحاجة للكتابة، ليظل صوتهم الدافئ محفوظاً بحيويته للأجيال القادمة.",
    icon: Users,
  },
  {
    q: "هل يتوفر خيار طباعة ألبوم ورقي فاخر (مطبوعات تراثية)؟",
    a: "نعم، يمكنك بنقرة واحدة تحويل خزينتك الرقمية إلى ألبوم تذكاري فاخر، مجلد بالجلد الطبيعي أو قماش الكتان التراثي ومزين بحياكة التلي والسدو، ويتم توصيله إلى باب منزلك في أي مكان داخل دولة الإمارات.",
    icon: Printer,
  },
];

const FAQ_ITEMS_EN = [
  {
    q: "How does Athr Thakra protect our private family photos?",
    a: "Every photograph, voice memo, and story uploaded to Athr Thakra is secured with client-side end-to-end encryption. Unlike open social media platforms, your family vault is completely invite-only, strictly ad-free, and never indexed by search engines or AI training scrapers.",
    icon: Shield,
  },
  {
    q: "Can I digitize old printed albums and vintage negatives?",
    a: "Yes! Athr Thakra features an intelligent heirloom scan tool that automatically detects borders, corrects perspective, removes dust/scratches, and restores faded sepia and vintage color tones while preserving the original historical charm.",
    icon: Archive,
  },
  {
    q: "How do elder family members contribute without tech complexity?",
    a: "We designed Athr Thakra with grandparents in mind. Elders can record voice memories with a single button tap, browse memories in large-print album mode, or receive printed physical keepsake albums generated automatically from your vault.",
    icon: Users,
  },
  {
    q: "Can we print a physical hardcover heirloom photo album?",
    a: "Absolutely. With one click, your digital Athr Thakra compiles into an exquisite, linen-bound or embossed leather heirloom album printed on archival acid-free paper and delivered directly to your family's doorstep across the UAE.",
    icon: Printer,
  },
];

export const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose, isArabic }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = isArabic ? FAQ_ITEMS_AR : FAQ_ITEMS_EN;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF5EB] rounded-lg shadow-2xl border border-[#D9CBB2] overflow-hidden max-h-[90vh] flex flex-col">
        
        <WashiTape
          className="-top-3 left-1/2 -translate-x-1/2"
          rotation={1}
          width="w-32"
          height="h-7"
        />

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8DEC9] flex items-center justify-between bg-[#F4EBDC]">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#8C482A]" />
            <h3 className="font-arabic-serif text-2xl font-bold text-[#3B2314]">
              {isArabic ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E4B2F] hover:bg-[#E8DCC6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FAQ Accordion List */}
        <div className="p-6 overflow-y-auto space-y-4 text-right">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-[#FAF7EE] border border-[#DDD0B9] rounded-lg overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-right flex items-center justify-between gap-4 hover:bg-[#F3E9D5] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#8C482A] shrink-0" />
                    <span className="font-arabic-serif text-lg font-bold text-[#3B2314]">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#8C482A] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-[#5C422F] leading-relaxed border-t border-[#E8DEC9]/50 bg-[#FCFAF5]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#F4EBDC] border-t border-[#E8DEC9] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
          >
            {isArabic ? "إغلاق الأسئلة" : "Close FAQ"}
          </button>
        </div>

      </div>
    </div>
  );
};
