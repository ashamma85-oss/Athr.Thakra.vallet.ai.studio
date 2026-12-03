import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  MapPin,
  Play,
  Pause,
  Share2,
  Heart,
  Download,
  BookmarkCheck,
  Trash2,
} from 'lucide-react';
import { MemoryItem } from './MemoryWallSection';
import { WashiTape } from './WashiTape';

interface MemoryModalProps {
  memory: MemoryItem | null;
  onClose: () => void;
  isArabic: boolean;
  isSaved?: boolean;
  canDelete?: boolean;
  onToggleSave?: () => void;
  onDelete?: () => void;
}

export const MemoryModal: React.FC<MemoryModalProps> = ({
  memory,
  onClose,
  isArabic,
  isSaved = false,
  canDelete = false,
  onToggleSave,
  onDelete,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
    setIsPlayingAudio(false);
  }, [memory?.id]);

  if (!memory) return null;

  const savedState = onToggleSave ? isSaved : isLiked;

  const handleToggleSaved = () => {
    if (onToggleSave) {
      onToggleSave();
    } else {
      setIsLiked((prev) => !prev);
    }
  };

  const handleDeleteClick = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete?.();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF5EB] rounded-lg shadow-2xl border border-[#D9CBB2] overflow-hidden max-h-[90vh] flex flex-col">
        
        <WashiTape
          className="-top-3 left-1/2 -translate-x-1/2"
          rotation={-1}
          width="w-32"
          height="h-7"
        />

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E8DEC9] flex items-center justify-between bg-[#F4EBDC]">
          <div className="flex items-center gap-2">
            <span className="font-arabic-serif text-xl sm:text-2xl font-bold text-[#3B2314]">
              {memory.title || (isArabic ? "ذكرى عائلية أصيلة" : "Family Heirloom Memory")}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E4B2F] hover:bg-[#E8DCC6] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Main Photo Display */}
          {memory.image && (
            <div className="relative rounded-md overflow-hidden bg-[#2D1B0F] border-4 border-[#FAF7F0] shadow-md">
              <img
                src={memory.image}
                alt={memory.title || "صورة من الذكريات"}
                className="w-full max-h-[380px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#A67C4A]/10 mix-blend-multiply pointer-events-none" />
            </div>
          )}

          {/* Note text if note */}
          {memory.type === 'note' && (
            <div className="p-8 bg-[#E4CCA3] rounded-md shadow-inner border border-[#CBB07E] text-center">
              <p className="font-arabic-script text-4xl text-[#3A2213] leading-relaxed">
                "{memory.noteText}"
              </p>
            </div>
          )}

          {/* Metadata badges: Date & Location */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#6C503A]">
            {memory.date && (
              <div className="flex items-center gap-1.5 bg-[#EFE4D0] px-3.5 py-1.5 rounded-full border border-[#D8C7AA]">
                <Calendar className="w-3.5 h-3.5 text-[#8A6746]" />
                <span className="font-semibold">{memory.date}</span>
              </div>
            )}
            {memory.location && (
              <div className="flex items-center gap-1.5 bg-[#EFE4D0] px-3.5 py-1.5 rounded-full border border-[#D8C7AA]">
                <MapPin className="w-3.5 h-3.5 text-[#8A6746]" />
                <span className="font-semibold">{memory.location}</span>
              </div>
            )}
            <div className={`${isArabic ? 'mr-auto' : 'ml-auto'} flex items-center gap-2`}>
              <button
                type="button"
                onClick={handleToggleSaved}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                  savedState
                    ? 'bg-[#EBD5B3] border-[#8C482A] text-[#8C482A]'
                    : 'bg-[#FAF5EB] border-[#D8C7AA] text-[#6C503A] hover:bg-[#EFE4D0]'
                }`}
              >
                {onToggleSave ? (
                  <BookmarkCheck className="w-3.5 h-3.5" />
                ) : (
                  <Heart className={`w-3.5 h-3.5 ${savedState ? 'fill-current text-[#8C482A]' : ''}`} />
                )}
                <span>
                  {savedState
                    ? isArabic
                      ? 'محفوظة في الجدار'
                      : 'Saved to Wall'
                    : isArabic
                    ? 'حفظ الذكرى'
                    : 'Save Memory'}
                </span>
              </button>
            </div>
          </div>

          {/* Story Narrative */}
          <div className="space-y-3">
            <h4 className="font-arabic-serif text-lg font-bold text-[#3B2314]">
              {isArabic ? "حكاية هذه الذكرى" : "The Story Behind This Moment"}
            </h4>
            <p className="text-sm sm:text-base text-[#573F2D] leading-relaxed">
              {memory.description || 
                (isArabic 
                  ? "لحظة أسرية خلدها الزمان، تروي تفاصيل الدفء في مجالس الأجداد، حين كانت الأحاديث تُروى بشغف وتنتقل القيم والأصالة من جيل إلى جيل."
                  : "A timeless recollection preserved in our family vault. These moments capture not merely a snapshot in time, but the laughter, bonds, and traditions passed faithfully through each generation.")}
            </p>
          </div>

          {/* Voice Memo Simulator */}
          {!memory.hideVoiceMemo && !memory.id.startsWith('about-gal-') && (
            <div className="p-4 bg-[#EFE3CD] rounded-md border border-[#D9CBB0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="w-10 h-10 rounded-full bg-[#4A2E1B] hover:bg-[#341F12] text-white flex items-center justify-center shadow transition-transform active:scale-95 cursor-pointer shrink-0"
                  aria-label={isPlayingAudio ? "Pause audio" : "Play audio recording"}
                >
                  {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className={`w-4 h-4 ${isArabic ? 'mr-0.5' : 'ml-0.5'}`} />}
                </button>
                <div>
                  <p className="font-arabic-serif text-sm font-bold text-[#381F10]">
                    {isPlayingAudio 
                      ? (isArabic ? "جارٍ الاستماع للتسجيل الصوتي..." : "Playing Voice Recollection...") 
                      : (isArabic ? "تسجيل صوتي: حكايات الجد والوالد (٠:٤٢)" : "Grandmother's Voice Memory (0:42)")}
                  </p>
                  <p className="text-xs text-[#7A5B3D]">
                    {isArabic ? "مسجّل في مجلس العائلة • محفوظ بجودة صوت أرشيفية" : "Recorded during family gathering • Archived in high fidelity"}
                  </p>
                </div>
              </div>

              {/* Simulated sound waves */}
              <div className="flex items-center gap-1 h-6">
                {[40, 70, 30, 90, 60, 45, 80, 20, 65, 85].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: isPlayingAudio ? `${h}%` : '20%' }}
                    className="w-1 bg-[#8C482A] rounded-full transition-all duration-300"
                  />
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-3.5 bg-[#F4EBDC] border-t border-[#E8DEC9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#543820] hover:text-[#2A160A] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copySuccess ? (isArabic ? "تم نسخ الرابط!" : "Link copied!") : (isArabic ? "مشاركة" : "Share")}</span>
            </button>

            {canDelete && onDelete && (
              <button
                type="button"
                onClick={handleDeleteClick}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  confirmDelete
                    ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white'
                    : 'bg-[#FBECE9] hover:bg-[#F5D8D2] text-[#8E2420] border border-[#E2B4AC]'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>
                  {confirmDelete
                    ? isArabic
                      ? 'تأكيد الحذف من الجدار'
                      : 'Confirm Delete'
                    : isArabic
                    ? 'حذف من الجدار'
                    : 'Delete'}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {memory.image && (
              <a
                href={memory.image}
                download="athr-thakra-memory.jpg"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#E9DCBE] hover:bg-[#DECFAC] text-[#3B2314] text-xs font-semibold rounded-full border border-[#CBB48B] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isArabic ? "تحميل نسخة" : "Download"}</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              {isArabic ? "إغلاق" : "Close"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
