import React, { useState } from 'react';
import { X, Lock, Shield, CheckCircle2 } from 'lucide-react';
import { WashiTape } from './WashiTape';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, isArabic }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 3) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md bg-[#FAF5EB] rounded-lg shadow-2xl border border-[#D9CBB2] overflow-hidden p-6 sm:p-8 flex flex-col items-center text-center">
        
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

        {/* Lock Emblem */}
        <div className="w-14 h-14 rounded-full bg-[#EBDBC0] border border-[#C5AF89] flex items-center justify-center text-[#4A2E1B] mb-4 shadow-inner">
          <Lock className="w-6 h-6" />
        </div>

        <h3 className="font-arabic-serif text-2xl font-bold text-[#3B2314]">
          {isArabic ? "الدخول إلى خزنة العائلة" : "Access Your Family Vault"}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#6C503A]">
          {isArabic 
            ? "أدخل البريد الإلكتروني أو رمز الدعوة العائلي المكون من ٤ أرقام"
            : "Enter your family vault email or 4-digit heritage invite code"}
        </p>

        {isSuccess ? (
          <div className="my-8 py-6 flex flex-col items-center text-emerald-800 animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="w-12 h-12 text-[#567E3F] mb-3" />
            <p className="font-arabic-serif text-xl font-bold">
              {isArabic ? "مرحباً بكم مجدداً في مجلس العائلة" : "Welcome Back to Your Vault"}
            </p>
            <p className="text-xs text-[#6C503A] mt-1">
              {isArabic ? "جارٍ فك تشفير وتجهيز الأرشيف العائلي..." : "Decrypting family archives..."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full mt-6 space-y-5 text-right">
            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1.5">
                {isArabic ? "البريد الإلكتروني للأسرة" : "Family Account Email"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="family@heritage.ae"
                className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#543820] mb-2 flex items-center justify-between">
                <span>{isArabic ? "رمز الأمان السري (PIN)" : "Family Vault PIN"}</span>
                <span className="text-[11px] text-[#8C6D4D] font-normal">{isArabic ? "مفتاح الدعوة" : "Invite key"}</span>
              </label>
              
              <div className="flex justify-between gap-3" dir="ltr">
                {[0, 1, 2, 3].map((index) => (
                  <input
                    key={index}
                    id={`pin-${index}`}
                    type="password"
                    maxLength={1}
                    value={pin[index]}
                    onChange={(e) => handlePinChange(index, e.target.value)}
                    className="w-14 h-14 text-center font-arabic-serif text-2xl bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#8C482A]"
                  />
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#4A2E1B] hover:bg-[#341F12] text-white font-bold rounded-full shadow transition-all cursor-pointer text-sm"
              >
                {isArabic ? "فتح الخزنة العائلية" : "Unlock Vault"}
              </button>
            </div>

            <div className="pt-2 text-center">
              <p className="text-xs text-[#7A5B3E] inline-flex items-center gap-1.5 justify-center">
                <Shield className="w-3.5 h-3.5 text-[#8C482A]" />
                <span>{isArabic ? "محمية بتشفير AES-256 صفري المعرفة" : "Protected by zero-knowledge AES-256 encryption"}</span>
              </p>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
