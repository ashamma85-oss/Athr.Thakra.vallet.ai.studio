import React, { useState } from 'react';
import { X, Send, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { WashiTape } from './WashiTape';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, isArabic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-[#FAF5EB] rounded-lg shadow-2xl border border-[#D9CBB2] overflow-hidden p-6 sm:p-8 flex flex-col">
        
        <WashiTape
          className="-top-3 left-1/2 -translate-x-1/2"
          rotation={-1}
          width="w-28"
          height="h-6"
        />

        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 rounded-full text-[#6E4B2F] hover:bg-[#E8DCC6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-arabic-serif text-2xl font-bold text-[#3B2314] text-right">
          {isArabic ? "تواصل مع فريق أثر ذكرى" : "Contact Athr Thakra"}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#6C503A] text-right">
          {isArabic 
            ? "نسعد بخدمتكم في توثيق تاريخ العائلة وطلب الألبومات التراثية الفاخرة" 
            : "We're honored to assist with heritage documentation and custom heirloom albums"}
        </p>

        {isSent ? (
          <div className="my-8 py-6 flex flex-col items-center text-emerald-800 text-center animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="w-12 h-12 text-[#567E3F] mb-3" />
            <p className="font-arabic-serif text-xl font-bold">
              {isArabic ? "شكراً لكم! تم استلام رسالتكم الكريمة" : "Thank you! Your message has been received"}
            </p>
            <p className="text-xs text-[#6C503A] mt-1">
              {isArabic ? "سيتواصل معكم مستشار التراث العائلي قريباً." : "Our heritage consultant will contact you shortly."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-right">
            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1">
                {isArabic ? "الاسم الكريم" : "Your Name"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isArabic ? "سعيد الشامسي" : "Saeed Al-Shamsi"}
                className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1">
                {isArabic ? "البريد الإلكتروني أو رقم الهاتف" : "Email or Phone Number"}
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="+971 50 123 4567"
                className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1">
                {isArabic ? "رسالتكم أو استفساركم" : "Your Message"}
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isArabic ? "استفسار بخصوص رقمنة ألبوم الأجداد أو طلب طباعة ألبوم تراثي..." : "How can we assist your family?"}
                className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs font-bold rounded-full shadow transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isArabic ? "إرسال الرسالة" : "Send Message"}</span>
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-[#E8DEC9] grid grid-cols-2 gap-2 text-[11px] text-[#7A5B3E]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#8C482A]" />
            <span>أبوظبي • دبي • العين</span>
          </div>
          <div className="flex items-center gap-1.5 justify-end">
            <Mail className="w-3.5 h-3.5 text-[#8C482A]" />
            <span>heritage@athr.ae</span>
          </div>
        </div>

      </div>
    </div>
  );
};
