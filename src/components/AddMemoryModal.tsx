import React, { useState } from 'react';
import { X, Calendar, MapPin, Check } from 'lucide-react';
import { MemoryItem } from './MemoryWallSection';
import { WashiTape } from './WashiTape';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newMemory: MemoryItem) => void;
  isArabic: boolean;
}

const PRESET_PHOTOS = [
  {
    titleAr: 'قلعة الجاهلي وقصر الحصن',
    titleEn: 'Heritage Fort',
    url: '/assets/images/memory_uae_fort_1794371487153.jpg',
  },
  {
    titleAr: 'شاطئ جميرا والطفولة',
    titleEn: 'Beach Memories',
    url: '/assets/images/memory_kids_beach_1794371488098.jpg',
  },
  {
    titleAr: 'أفق الإمارات عند الغروب',
    titleEn: 'Dubai Sunset',
    url: '/assets/images/memory_dubai_skyline_1794371488702.jpg',
  },
  {
    titleAr: 'لقاء العائلة في المجلس',
    titleEn: 'Family Gathering',
    url: '/assets/images/hero_emirati_family_album_1794371486618.jpg',
  },
  {
    titleAr: 'الأم والطفل في البيت التراثي',
    titleEn: 'Mother & Child',
    url: '/assets/images/memory_mother_child_1794371489015.jpg',
  },
];

export const AddMemoryModal: React.FC<AddMemoryModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  isArabic,
}) => {
  const [type, setType] = useState<'polaroid' | 'note'>('polaroid');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(isArabic ? 'صيف ١٩٩٨' : 'Summer 1998');
  const [location, setLocation] = useState(isArabic ? 'أبوظبي، الإمارات' : 'Abu Dhabi, UAE');
  const [description, setDescription] = useState('');
  const [noteText, setNoteText] = useState('');
  const [selectedImage, setSelectedImage] = useState(PRESET_PHOTOS[0].url);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRotation = (Math.random() * 8 - 4);
    const newMemory: MemoryItem = {
      id: `mem-${Date.now()}`,
      type,
      title: type === 'polaroid' ? (title || (isArabic ? 'لحظة عائلية أصيلة' : 'Family Heirloom Moment')) : undefined,
      noteText: type === 'note' ? (noteText || (isArabic ? 'في القلب دائماً ♡' : 'Cherished always ♡')) : undefined,
      image: type === 'polaroid' ? selectedImage : undefined,
      rotation: Math.round(randomRotation * 10) / 10,
      tapeRotation: Math.round((Math.random() * 14 - 7)),
      location,
      date,
      description: description || (isArabic ? 'ذكرى طيبة محفوظة بعناية في الخزنة العائلية للأجيال القادمة.' : 'A treasured memory preserved for the family archive.'),
    };

    onAdd(newMemory);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-[#FAF5EB] rounded-lg shadow-2xl border border-[#D9CBB2] overflow-hidden max-h-[90vh] flex flex-col">
        
        <WashiTape
          className="-top-3 left-1/2 -translate-x-1/2"
          rotation={-2}
          width="w-32"
          height="h-7"
        />

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8DEC9] flex items-center justify-between bg-[#F4EBDC]">
          <h3 className="font-arabic-serif text-2xl font-bold text-[#3B2314]">
            {isArabic ? "أضف ذكرى جديدة إلى جدار العائلة" : "Pin a Memory to Your Wall"}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#6E4B2F] hover:bg-[#E8DCC6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-right">
          {/* Format selection */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setType('polaroid')}
              className={`flex-1 py-2.5 px-4 rounded-lg border text-sm font-bold transition-all cursor-pointer ${
                type === 'polaroid'
                  ? 'bg-[#EBDBC0] border-[#8C482A] text-[#3B2314] shadow-sm'
                  : 'bg-[#F2E7D3] border-[#DACBB1] text-[#694F38] hover:bg-[#EBDFCB]'
              }`}
            >
              {isArabic ? "صورة فوتوغرافية (بولارويد)" : "Polaroid Photograph"}
            </button>
            <button
              type="button"
              onClick={() => setType('note')}
              className={`flex-1 py-2.5 px-4 rounded-lg border text-sm font-bold transition-all cursor-pointer ${
                type === 'note'
                  ? 'bg-[#EBDBC0] border-[#8C482A] text-[#3B2314] shadow-sm'
                  : 'bg-[#F2E7D3] border-[#DACBB1] text-[#694F38] hover:bg-[#EBDFCB]'
              }`}
            >
              {isArabic ? "قصاصة خطية (ملاحظة)" : "Handwritten Sticky Note"}
            </button>
          </div>

          {type === 'polaroid' ? (
            <>
              {/* Photo selector */}
              <div>
                <label className="block text-xs font-bold text-[#543820] mb-2">
                  {isArabic ? "اختر صورة من أرشيف التراث أو اللقاءات:" : "Select Heirloom Photograph:"}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {PRESET_PHOTOS.map((photo, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImage(photo.url)}
                      className={`relative aspect-[4/3] rounded overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedImage === photo.url
                          ? 'border-[#8C482A] ring-2 ring-[#C8A261] scale-105'
                          : 'border-[#D9CCB4] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={photo.url} alt={isArabic ? photo.titleAr : photo.titleEn} className="w-full h-full object-cover" />
                      {selectedImage === photo.url && (
                        <div className="absolute top-1 right-1 bg-[#8C482A] text-white rounded-full p-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title input */}
              <div>
                <label className="block text-xs font-bold text-[#543820] mb-1.5">
                  {isArabic ? "عنوان الذكرى" : "Memory Title"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={isArabic ? "مثال: زيارة قصر الحصن مع الوالد" : "e.g., Al Jahili Fort With Grandfather"}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] focus:outline-none focus:ring-1 focus:ring-[#8C482A] text-sm font-semibold"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1.5">
                {isArabic ? "نص الملاحظة الخطية" : "Handwritten Note Message"}
              </label>
              <textarea
                required
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder={isArabic ? "مثال: سهرة رمضانية دافئة في بيت الأجداد ♡" : "e.g., Our desert camping night under starry skies ♡"}
                className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] font-arabic-script text-2xl focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>
          )}

          {/* Date & Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1.5 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#8C482A]" />
                <span>{isArabic ? "السنة / التاريخ" : "Year / Date"}</span>
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder={isArabic ? "مثال: ربيع ١٩٩٢" : "e.g. Summer 1989"}
                className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#543820] mb-1.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#8C482A]" />
                <span>{isArabic ? "المكان" : "Location"}</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={isArabic ? "مثال: واحة العين" : "e.g. Al Ain Oasis"}
                className="w-full px-3.5 py-2 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-[#543820] mb-1.5">
              {isArabic ? "قصة الذكرى وتفاصيلها" : "Family Story Recollection"}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={isArabic ? "اكتب تفاصيل القصة كما رواها الكبار، وما الذي جعل هذا اليوم مميزاً لا يُنسى..." : "Write the cherished family context..."}
              className="w-full px-3.5 py-2.5 bg-[#FAF7EE] border border-[#D9CBB0] rounded-md text-[#3B2314] text-sm focus:outline-none focus:ring-1 focus:ring-[#8C482A]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold text-[#6E4B2F] hover:bg-[#EAE0CF] rounded-full transition-colors cursor-pointer"
            >
              {isArabic ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs font-bold rounded-full shadow transition-all cursor-pointer"
            >
              {isArabic ? "تثبيت في جدار الذكريات" : "Pin to Memory Wall"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
