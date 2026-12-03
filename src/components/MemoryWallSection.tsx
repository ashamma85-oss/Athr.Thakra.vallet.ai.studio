import React, { useState, useEffect } from 'react';
import {
  Plus,
  Check,
  Download,
  Share2,
  Layers,
  Tablet,
  Sparkles,
  X,
  Lock,
  ZoomIn,
  Trash2,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { BotanicalSprig } from './BotanicalSprig';
import { SaduPattern } from './SaduPattern';

export interface MemoryItem {
  id: string;
  type: 'polaroid' | 'note';
  title?: string;
  noteText?: string;
  image?: string;
  rotation: number;
  location?: string;
  date?: string;
  description?: string;
  tapeRotation?: number;
  category?: 'majlis' | 'beach' | 'heritage' | 'notes';
  hideVoiceMemo?: boolean;
}

interface MemoryWallSectionProps {
  memories: MemoryItem[];
  savedMemoryIds?: string[];
  searchQuery: string;
  onSelectMemory: (memory: MemoryItem) => void;
  onAddMemory: () => void;
  onDeleteMemories?: (ids: string[]) => void;
  onSaveMemories?: (ids: string[]) => void;
  onResetMemories?: () => void;
  isArabic: boolean;
}

export const MemoryWallSection: React.FC<MemoryWallSectionProps> = ({
  memories,
  savedMemoryIds = [],
  searchQuery,
  onSelectMemory,
  onAddMemory,
  onDeleteMemories,
  onSaveMemories,
  onResetMemories,
  isArabic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'wall' | 'tablet'>('wall');
  const [tabletSubView, setTabletSubView] = useState<'video' | 'interactive'>('video');
  const [isTabletVideoZoomed, setIsTabletVideoZoomed] = useState(false);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    tone: 'saved' | 'deleted' | 'info';
  } | null>(null);

  const showStatus = (text: string, tone: 'saved' | 'deleted' | 'info' = 'info') => {
    setStatusMessage({ text, tone });
  };

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  // Keep selectedIds synced if memories are removed externally
  useEffect(() => {
    const existingIds = new Set(memories.map((m) => m.id));
    setSelectedIds((prev) => prev.filter((id) => existingIds.has(id)));
  }, [memories]);

  // Reset inline delete confirmation whenever selection changes
  useEffect(() => {
    setConfirmDelete(false);
  }, [selectedIds.length]);

  // Categories list
  const categories = [
    { id: 'all', labelAr: 'جميع الذكريات', labelEn: 'All Memories' },
    {
      id: 'saved',
      labelAr: savedMemoryIds.length > 0 ? `المحفوظة (${savedMemoryIds.length})` : 'المحفوظة',
      labelEn: savedMemoryIds.length > 0 ? `Saved (${savedMemoryIds.length})` : 'Saved',
    },
    { id: 'majlis', labelAr: 'مجالس الأجداد', labelEn: 'Family Majlis' },
    { id: 'beach', labelAr: 'طفولة وبحر', labelEn: 'Childhood & Sea' },
    { id: 'heritage', labelAr: 'معالم وقلاع', labelEn: 'Forts & Heritage' },
    { id: 'notes', labelAr: 'قصاصات خطية', labelEn: 'Handwritten Notes' },
  ];

  // Filtering
  const filteredMemories = memories.filter((item) => {
    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = 
        item.title?.toLowerCase().includes(q) ||
        item.noteText?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q);
      if (!match) return false;
    }

    // Category filter
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'saved') return savedMemoryIds.includes(item.id);
    if (selectedCategory === 'notes') return item.type === 'note';
    if (selectedCategory === 'majlis') return item.category === 'majlis' || (!item.category && item.title?.includes('مجلس'));
    if (selectedCategory === 'beach') return item.category === 'beach' || (!item.category && (item.title?.includes('جميرا') || item.title?.includes('شاطئ')));
    if (selectedCategory === 'heritage') return item.category === 'heritage' || (!item.category && (item.title?.includes('الجاهلي') || item.title?.includes('الحصن') || item.title?.includes('أفق')));
    return true;
  });

  const toggleSelectId = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectAll = () => {
    setSelectedIds(filteredMemories.map(m => m.id));
  };

  const clearSelection = () => {
    setSelectedIds([]);
    setConfirmDelete(false);
    setIsSelectionMode(false);
  };

  const handleBatchShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2000);
  };

  const handleBatchSave = () => {
    if (selectedIds.length === 0) return;
    onSaveMemories?.(selectedIds);
    const count = selectedIds.length;
    showStatus(
      isArabic
        ? `تم حفظ ${count} من الذكريات المحددة في جدارك العائلي بنجاح.`
        : `Saved ${count} selected ${count === 1 ? 'memory' : 'memories'} to your family wall.`,
      'saved'
    );
    setConfirmDelete(false);
  };

  const handleBatchDelete = () => {
    if (selectedIds.length === 0) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    const count = selectedIds.length;
    onDeleteMemories?.(selectedIds);
    setSelectedIds([]);
    setConfirmDelete(false);
    showStatus(
      isArabic
        ? `تم حذف ${count} من الذكريات المحددة من الجدار وحفظ التعديل.`
        : `Deleted ${count} selected ${count === 1 ? 'memory' : 'memories'} from your wall.`,
      'deleted'
    );
  };

  const handleBatchExport = () => {
    const chosen = memories.filter((m) => selectedIds.includes(m.id));
    if (chosen.length === 0) return;
    const lines = [
      isArabic ? 'أثر ذكرى — ملخص الألبوم العائلي المحدد' : 'Athr Thakra — Selected Family Wall Export',
      '==================================================',
      ...chosen.map((item, idx) => {
        const heading = item.title || item.noteText || `Memory #${idx + 1}`;
        const meta = [item.date, item.location].filter(Boolean).join(' · ');
        return `\n${idx + 1}. ${heading}${meta ? ` (${meta})` : ''}\n${item.description || ''}`;
      }),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = isArabic ? 'ذكريات-جدار-أثر-ذكرى.txt' : 'athr-thakra-selected-wall.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showStatus(
      isArabic
        ? `تم تنزيل نسخة أرشيفية تضم ${chosen.length} ذكريات محددة.`
        : `Downloaded archival summary for ${chosen.length} selected ${chosen.length === 1 ? 'memory' : 'memories'}.`,
      'info'
    );
  };

  return (
    <section id="memory-wall" className="relative py-20 sm:py-28 bg-[#F6EFE3] overflow-hidden">
      {/* Background warm parchment pattern */}
      <div className="absolute inset-0 bg-parchment opacity-70 pointer-events-none" />

      {/* Botanical Sprig on border */}
      <div className="absolute -right-6 top-24 z-10 pointer-events-none">
        <BotanicalSprig className="w-32 sm:w-48 h-64 sm:h-88 text-[#7D6040]" variant="right" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Decorative Lines */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 mb-8 sm:mb-10">
          <div className="h-[1px] w-16 sm:w-32 bg-[#A88863]/60 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
          </div>
          
          <h2 className="font-arabic-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#381F10] tracking-tight text-center">
            {isArabic ? "جدار الذكريات العائلية" : "Our Memory Wall"}
          </h2>
          
          <div className="h-[1px] w-16 sm:w-32 bg-[#A88863]/60 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#8C482A]" />
          </div>
        </div>

        {/* Subtitle description */}
        <p className="text-center font-sans text-sm sm:text-base text-[#684C35] max-w-xl mx-auto mb-8">
          {isArabic 
            ? "تصفح ذكريات العائلة المصنفة، أو اختر نمط العرض التفاعلي كما يظهر في لوح أثر ذكرى."
            : "Browse family memories by category, or toggle the interactive digital tablet view."}
        </p>

        {/* Control Toolbar: Category Selection + View Switcher + Multi-Select Mode */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#EFE3CF]/70 p-3 sm:p-4 rounded-2xl border border-[#D9CBB0] shadow-sm">
          
          {/* Category Tabs (Interactive Selection) */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#4A2E1B] text-[#FAF5EB] shadow-sm'
                      : 'bg-[#FAF6EE] text-[#5C412C] hover:bg-[#E7D7C1] border border-[#DACBB2]'
                  }`}
                >
                  {isArabic ? cat.labelAr : cat.labelEn}
                </button>
              );
            })}
          </div>

          {/* Action Buttons: View Toggle & Multi-select Toggle & Add Memory */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
            
            {/* View Mode Toggle: Wall vs Tablet (Matching Video) */}
            <div className="flex items-center bg-[#FAF6EE] p-1 rounded-full border border-[#DACBB2]">
              <button
                onClick={() => setViewMode('wall')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'wall'
                    ? 'bg-[#4A2E1B] text-white shadow-xs'
                    : 'text-[#6C503A] hover:text-[#3B2314]'
                }`}
                title="جدار البولارويد التراثي"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isArabic ? "جدار حر" : "Wall"}</span>
              </button>
              <button
                onClick={() => setViewMode('tablet')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'tablet'
                    ? 'bg-[#8C482A] text-white shadow-xs'
                    : 'text-[#6C503A] hover:text-[#3B2314]'
                }`}
                title="عرض اللوح الرقمي كما في الفيديو"
              >
                <Tablet className="w-3.5 h-3.5" />
                <span>{isArabic ? "لوح رقمي" : "Tablet"}</span>
              </button>
            </div>

            {/* Selection Mode Toggle */}
            <button
              onClick={() => {
                setIsSelectionMode(!isSelectionMode);
                if (isSelectionMode) setSelectedIds([]);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                isSelectionMode
                  ? 'bg-[#8C482A] text-white border-[#8C482A]'
                  : 'bg-[#FAF6EE] text-[#4A2E1B] border-[#DACBB2] hover:bg-[#EAE0CF]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {isSelectionMode 
                  ? (isArabic ? "إنهاء التحديد" : "Done") 
                  : (isArabic ? "تحديد ذكريات" : "Select")}
              </span>
            </button>

            {/* Add Memory Button */}
            <button
              onClick={onAddMemory}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs sm:text-sm font-bold rounded-full shadow transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isArabic ? "أضف ذكرى" : "Pin"}</span>
            </button>
          </div>

        </div>

        {/* Inline Feedback Banner for Save / Delete / Export actions */}
        {statusMessage && (
          <div
            role="status"
            className={`mb-6 px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold shadow-xs ${
              statusMessage.tone === 'deleted'
                ? 'bg-[#FDF1EE] border-[#E2B5AC] text-[#7A231D]'
                : 'bg-[#F5EFE2] border-[#C8A97C] text-[#3B2314]'
            }`}
          >
            <div className="flex items-center gap-2">
              {statusMessage.tone === 'deleted' ? (
                <Trash2 className="w-4 h-4 shrink-0 text-[#9E2A2B]" />
              ) : (
                <BookmarkCheck className="w-4 h-4 shrink-0 text-[#8C482A]" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="p-1 rounded-md opacity-70 hover:opacity-100 cursor-pointer"
              aria-label={isArabic ? 'إغلاق الإشعار' : 'Dismiss notice'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Selection Mode Prompt Hint when active with 0 items selected */}
        {isSelectionMode && selectedIds.length === 0 && filteredMemories.length > 0 && (
          <div className="mb-6 px-4 py-2.5 rounded-xl bg-[#EFE3CF]/80 border border-[#D8C5A7] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#4A2E1B]">
            <span>
              {isArabic
                ? 'اضغط على أي بطاقة من الجدار لتحديدها ثم اختر حفظ أو حذف.'
                : 'Click any memory card on the wall to select it, then choose Save or Delete.'}
            </span>
            <button
              type="button"
              onClick={selectAll}
              className="font-bold text-[#8C482A] hover:underline cursor-pointer"
            >
              {isArabic ? 'تحديد الكل' : 'Select All'}
            </button>
          </div>
        )}

        {/* Floating Selection Action Bar (Appears when items are selected) */}
        {selectedIds.length > 0 && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[94vw] sm:w-auto max-w-3xl bg-[#381F10] text-[#FAF5EB] px-4 sm:px-5 py-3 rounded-2xl sm:rounded-full shadow-2xl border border-[#A88863]/70 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0">
              <span className="w-6 h-6 rounded-full bg-[#8C482A] flex items-center justify-center text-xs tabular-nums">
                {selectedIds.length}
              </span>
              <span>{isArabic ? "محدد" : "Selected"}</span>
            </div>

            <div className="hidden sm:block h-5 w-[1px] bg-white/20" />

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={selectAll}
                className="px-2 py-1 text-xs text-[#E0C097] hover:underline cursor-pointer whitespace-nowrap"
              >
                {isArabic ? "تحديد الكل" : "Select All"}
              </button>

              <button
                type="button"
                onClick={handleBatchSave}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C8A261] hover:bg-[#D5B072] text-[#2A160A] rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{isArabic ? "حفظ المحدد" : "Save"}</span>
              </button>

              <button
                type="button"
                onClick={handleBatchDelete}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  confirmDelete
                    ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white ring-2 ring-[#FCA5A5]'
                    : 'bg-[#7F2A22] hover:bg-[#99332A] text-[#FAF5EB]'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>
                  {confirmDelete
                    ? isArabic
                      ? `تأكيد الحذف (${selectedIds.length})`
                      : `Confirm Delete (${selectedIds.length})`
                    : isArabic
                    ? "حذف المحدد"
                    : "Delete"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleBatchShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#52301A] hover:bg-[#663C21] rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{shareSuccess ? (isArabic ? "تم النسخ!" : "Copied!") : (isArabic ? "مشاركة" : "Share")}</span>
              </button>

              <button
                type="button"
                onClick={handleBatchExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#52301A] hover:bg-[#663C21] text-[#F4E6CE] rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isArabic ? "تصدير" : "Export"}</span>
              </button>

              <button
                type="button"
                onClick={clearSelection}
                className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
                title={isArabic ? "إلغاء التحديد" : "Clear selection"}
                aria-label={isArabic ? "إلغاء التحديد" : "Clear selection"}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* View Mode 1: Traditional Organic Polaroid Wall */}
        {viewMode === 'wall' && (
          <div>
            {filteredMemories.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <p className="font-arabic-serif text-2xl text-[#6B503B]">
                  {memories.length === 0
                    ? isArabic
                      ? 'تم حذف جميع بطاقات الجدار الحالية'
                      : 'All cards on this memory wall have been deleted'
                    : selectedCategory === 'saved'
                    ? isArabic
                      ? 'لا توجد ذكريات محفوظة بعد — حدد أي بطاقة واضغط «حفظ المحدد»'
                      : 'No saved memories yet — select any card and click Save'
                    : isArabic
                    ? 'لم نجد ذكريات في هذا التصنيف'
                    : 'No memories found in this category'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {memories.length === 0 && onResetMemories && (
                    <button
                      type="button"
                      onClick={() => {
                        onResetMemories();
                        setSelectedCategory('all');
                        showStatus(
                          isArabic
                            ? 'تمت استعادة ذكريات الجدار الافتراضية.'
                            : 'Default family wall memories restored.',
                          'saved'
                        );
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#4A2E1B] hover:bg-[#341F12] text-white text-xs sm:text-sm font-bold rounded-full cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'استعادة الجدار الافتراضي' : 'Restore Default Wall'}</span>
                    </button>
                  )}
                  {selectedCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('all')}
                      className="text-xs sm:text-sm font-bold text-[#8C482A] underline cursor-pointer"
                    >
                      {isArabic ? "عرض جميع الذكريات" : "View all memories"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-6 py-6">
                {filteredMemories.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  const isSaved = savedMemoryIds.includes(item.id);

                  if (item.type === 'polaroid') {
                    return (
                      <div
                        key={item.id}
                        onClick={(e) => {
                          if (isSelectionMode) {
                            toggleSelectId(item.id, e);
                          } else {
                            onSelectMemory(item);
                          }
                        }}
                        style={{ transform: `rotate(${item.rotation}deg)` }}
                        className={`relative w-full max-w-[280px] sm:max-w-[290px] cursor-pointer group transition-all duration-300 hover:z-30 hover:scale-105 ${
                          isSelected ? 'ring-4 ring-[#C8A261] rounded-md scale-105 z-20' : ''
                        }`}
                      >
                        {/* Top washi tape */}
                        <WashiTape
                          className="-top-3 left-1/2 -translate-x-1/2"
                          rotation={item.tapeRotation || 0}
                          width="w-24"
                          height="h-6"
                        />

                        {/* Saved Corner Marker */}
                        {isSaved && (
                          <div
                            title={isArabic ? 'محفوظة في جدارك' : 'Saved on your wall'}
                            className="absolute top-2 left-2 z-20 w-6 h-6 rounded-full bg-[#381F10]/90 text-[#E5C58A] flex items-center justify-center shadow-sm"
                          >
                            <Bookmark className="w-3.5 h-3.5 fill-current" />
                          </div>
                        )}

                        {/* Selection Checkbox */}
                        {isSelectionMode && (
                          <div 
                            onClick={(e) => toggleSelectId(item.id, e)}
                            className={`absolute top-2 right-2 z-30 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all ${
                              isSelected ? 'bg-[#8C482A] text-white' : 'bg-white/90 text-transparent border border-black/20'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}

                        {/* Polaroid card frame */}
                        <div className="polaroid-frame p-3 pb-8 rounded-[2px] bg-[#FAF7F0] border border-[#E9E0CE]">
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2C1C11] rounded-[1px]">
                            <img
                              src={item.image}
                              alt={item.title || "صورة من الأرشيف العائلي"}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-[#A67C4A]/10 mix-blend-multiply pointer-events-none" />
                          </div>

                          {item.title && (
                            <div className="mt-3 text-center">
                              <p className="font-arabic-serif text-base font-bold text-[#482F1D] truncate px-1">
                                {item.title}
                              </p>
                              {item.date && (
                                <p className="text-[12px] text-[#8C6D4F] font-sans mt-0.5">
                                  {item.date}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  // Sticky Note
                  return (
                    <div
                      key={item.id}
                      onClick={(e) => {
                        if (isSelectionMode) {
                          toggleSelectId(item.id, e);
                        } else {
                          onSelectMemory(item);
                        }
                      }}
                      style={{ transform: `rotate(${item.rotation}deg)` }}
                      className={`relative w-44 sm:w-48 h-40 sm:h-44 bg-[#E0CA9F] p-4 rounded-sm shadow-[0_6px_14px_rgba(60,35,20,0.15)] border border-[#CBB184] flex flex-col items-center justify-center text-center cursor-pointer group transition-all duration-300 hover:z-30 hover:scale-105 shrink-0 ${
                        isSelected ? 'ring-4 ring-[#C8A261] scale-105 z-20' : ''
                      }`}
                    >
                      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.8),transparent)]" />
                      
                      {isSaved && (
                        <div
                          title={isArabic ? 'محفوظة في جدارك' : 'Saved on your wall'}
                          className="absolute top-2 left-2 z-20 w-6 h-6 rounded-full bg-[#381F10]/90 text-[#E5C58A] flex items-center justify-center shadow-sm"
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                        </div>
                      )}

                      {isSelectionMode && (
                        <div 
                          onClick={(e) => toggleSelectId(item.id, e)}
                          className={`absolute top-2 right-2 z-30 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all ${
                            isSelected ? 'bg-[#8C482A] text-white' : 'bg-white/90 text-transparent border border-black/20'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}

                      <div className="relative z-10 flex flex-col items-center">
                        <p className={`${isArabic ? 'font-arabic-script' : 'font-script'} text-2xl sm:text-3xl text-[#3A2213] leading-normal select-none`}>
                          {!isArabic 
                            ? (item.id === 'mem-2' ? 'Our UAE story ♡' : item.id === 'mem-4' ? 'Good times. Forever ♡' : item.noteText)
                            : item.noteText}
                        </p>
                        <div className="mt-1 w-16 h-1 relative">
                          <svg viewBox="0 0 70 8" fill="none" className="w-full text-[#6D4C2F]">
                            <path d="M2,5 Q35,1 68,4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* View Mode 2: Sleek Digital Tablet Selection Showcase (Directly Matching the Video at 00:06-00:08) */}
        {viewMode === 'tablet' && (
          <div className="max-w-4xl mx-auto my-6">
            
            {/* Tablet Hardware Frame */}
            <div className="bg-[#2B1B11] p-4 sm:p-7 rounded-[28px] shadow-[0_24px_60px_rgba(40,20,10,0.4)] border-4 border-[#422919]">
              
              {/* Tablet Screen Surface */}
              <div className="bg-[#FAF4E8] rounded-[18px] p-5 sm:p-8 border border-[#D9CBB0] relative overflow-hidden shadow-inner">
                
                {/* Tablet Top App Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E8DEC9] mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#7B5836] rounded p-0.5 flex items-center justify-center shadow-xs">
                      <div className="w-full h-full border border-dashed border-[#A9845B] rounded-[2px]" />
                    </div>
                    <span className="font-arabic-serif font-bold text-base text-[#3B2314]">
                      {isArabic ? "أثر ذكرى • ATHR THAKRA" : "ATHR THAKRA"}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[#8C6D4D] flex items-center gap-3">
                    <span>{isArabic ? "الرئيسية" : "Home"}</span>
                    <span>•</span>
                    <span>{isArabic ? "جدار الذكريات" : "Memory Wall"}</span>
                    <span>•</span>
                    <span>{isArabic ? "الخزنة" : "Vault"}</span>
                  </div>
                </div>

                {/* Tablet Sub-View Switcher: Live Video Demo vs Interactive Cards */}
                <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
                  <div>
                    <h3 className="font-arabic-serif text-2xl sm:text-3xl font-bold text-[#3B2314]">
                      {isArabic ? "جدار الذكريات على اللوح الذكي" : "Family Memory Wall on Tablet"}
                    </h3>
                    <p className="text-xs text-[#7A5B3E] font-medium mt-1">
                      {isArabic ? "شاهد عرض اللوح التفاعلي الحي بالصوت الأصلي، أو تصفح البطاقات" : "Watch the live tablet recording with original audio or explore cards"}
                    </p>
                  </div>

                  <div className="flex items-center bg-[#EDE0CB] p-1 rounded-full border border-[#D5C2A4]">
                    <button
                      onClick={() => setTabletSubView('video')}
                      className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        tabletSubView === 'video'
                          ? 'bg-[#8C482A] text-white shadow-xs'
                          : 'text-[#5C3F28] hover:text-[#3B2314]'
                      }`}
                    >
                      <span>▶</span>
                      <span>{isArabic ? "فيديو العرض الحي" : "Live Video Demo"}</span>
                    </button>
                    <button
                      onClick={() => setTabletSubView('interactive')}
                      className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        tabletSubView === 'interactive'
                          ? 'bg-[#8C482A] text-white shadow-xs'
                          : 'text-[#5C3F28] hover:text-[#3B2314]'
                      }`}
                    >
                      <span>{isArabic ? "البطاقات التفاعلية" : "Interactive Cards"}</span>
                    </button>
                  </div>
                </div>

                {/* SubView Content: Live Demonstration Video or Interactive Grid */}
                {tabletSubView === 'video' ? (
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-[0_8px_24px_rgba(0,0,0,0.3)] border border-[#C5AF89] group">
                    <video
                      src="/assets/aistudio/gemini_generated_video_5a71f123_aa475fef.mp4"
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                      loop
                      playsInline
                    />

                    {/* Quick Zoom Button Overlay */}
                    <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setIsTabletVideoZoomed(true)}
                        className="px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 text-white text-xs font-bold border border-white/20 shadow-lg flex items-center gap-1.5 cursor-pointer backdrop-blur-sm"
                        title={isArabic ? "تكبير الفيديو لملء الشاشة" : "Zoom video full screen"}
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-[#E0C097]" />
                        <span>{isArabic ? "تكبير" : "Zoom"}</span>
                      </button>
                    </div>

                    {/* Zoom Modal for Tablet Video */}
                    {isTabletVideoZoomed && (
                      <div className="fixed inset-0 z-[110] bg-[#160B05]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
                        {/* Top Bar with Exit Button */}
                        <div className="flex items-center justify-between text-white pb-3 border-b border-white/10 shrink-0">
                          <div className="flex items-center gap-2">
                            <Tablet className="w-4 h-4 text-[#E0C097]" />
                            <span className="font-arabic-serif font-bold text-sm">
                              {isArabic ? "عرض اللوح الذكي المكبر" : "Tablet Demo - Zoomed View"}
                            </span>
                          </div>

                          <button
                            onClick={() => setIsTabletVideoZoomed(false)}
                            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 text-xs sm:text-sm font-bold border border-white/20 transition-all cursor-pointer shadow-md"
                          >
                            <X className="w-4 h-4 text-red-300" />
                            <span>{isArabic ? "خروج من التكبير" : "Exit Zoom"}</span>
                            <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono hidden sm:inline">ESC</span>
                          </button>
                        </div>

                        {/* Centered Large Video */}
                        <div className="max-w-5xl max-h-[75vh] w-full mx-auto my-auto aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-[#8C482A] bg-black">
                          <video
                            src="/assets/aistudio/gemini_generated_video_5a71f123_aa475fef.mp4"
                            className="w-full h-full object-cover"
                            controls
                            preload="metadata"
                            loop
                            playsInline
                          />
                        </div>

                        {/* Bottom Exit Bar */}
                        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-white shrink-0">
                          <span className="text-xs text-white/60 hidden sm:inline font-sans">
                            {isArabic ? "اضغط على زر الخروج للعودة إلى اللوح الذكي" : "Click Exit to return to the tablet view"}
                          </span>

                          <button
                            onClick={() => setIsTabletVideoZoomed(false)}
                            className="mx-auto sm:mx-0 px-6 py-2.5 rounded-full bg-[#8C482A] hover:bg-[#A85834] text-white text-sm font-bold shadow-2xl border-2 border-[#C8A261] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                            <span className="font-arabic-serif">{isArabic ? "خروج من التكبير (Exit Zoom)" : "Exit Zoom ✕"}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
                    {filteredMemories.slice(0, 4).map((item) => {
                      const isSelected = selectedIds.includes(item.id);
                      const isSaved = savedMemoryIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={(e) => {
                            if (isSelectionMode) {
                              toggleSelectId(item.id, e);
                            } else {
                              onSelectMemory(item);
                            }
                          }}
                          className={`relative bg-[#FAF7F0] p-2 sm:p-2.5 rounded-lg border shadow-sm transition-all cursor-pointer hover:-translate-y-1 ${
                            isSelected ? 'border-[#C8A261] ring-2 ring-[#C8A261]' : 'border-[#DDD0B9] hover:border-[#8C482A]'
                          }`}
                        >
                          {isSaved && (
                            <span className="absolute top-2 left-2 z-10 w-5 h-5 rounded-full bg-[#381F10]/90 text-[#E5C58A] flex items-center justify-center">
                              <Bookmark className="w-3 h-3 fill-current" />
                            </span>
                          )}
                          {isSelectionMode && (
                            <span
                              className={`absolute top-2 right-2 z-10 w-5 h-5 rounded-full flex items-center justify-center ${
                                isSelected ? 'bg-[#8C482A] text-white' : 'bg-white/90 text-transparent border border-black/20'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                          <div className="aspect-[4/3] rounded overflow-hidden bg-[#2C1C11] mb-2">
                            {item.image ? (
                              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-[#E0CA9F] flex items-center justify-center p-2 text-center">
                                <span className="font-arabic-script text-base text-[#3A2213]">{item.noteText}</span>
                              </div>
                            )}
                          </div>
                          <p className="font-arabic-serif text-xs font-bold text-[#3B2314] text-center truncate">
                            {item.title || item.noteText}
                          </p>
                          <p className="text-[10px] text-[#8C6D4F] text-center mt-0.5">
                            {item.date || "محفوظ في الخزنة"}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Bottom Tablet Lock & Journey Button matching video */}
                <div className="mt-8 pt-4 border-t border-[#E8DEC9] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#EBDBC0] border border-[#C5AF89] flex items-center justify-center text-[#8C482A] shadow-inner">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <p className="font-arabic-serif text-sm font-bold text-[#3B2314]">
                        {isArabic ? "خزنة العائلة المشفرة" : "Encrypted Family Vault"}
                      </p>
                      <p className="text-[11px] text-[#7A5B3E]">
                        {isArabic ? "جميع الذكريات مؤمّنة للأجيال القادمة" : "Protected for future generations"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={onAddMemory}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#8C482A] hover:bg-[#A85834] text-white text-xs sm:text-sm font-bold rounded-full shadow transition-all hover:scale-105 active:scale-95 cursor-pointer font-arabic-serif"
                  >
                    <Sparkles className="w-4 h-4 text-[#F3EADB]" />
                    <span>{isArabic ? "ابدأ رحلتك وحفظ ذكرياتك" : "Start Your Journey"}</span>
                  </button>
                </div>

                {/* Sadu border at bottom of screen */}
                <div className="mt-4 -mx-8 -mb-8">
                  <SaduPattern className="w-full h-2.5 opacity-80" />
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

      {/* Al Sadu decorative heritage weave strip */}
      <div className="mt-12">
        <SaduPattern className="w-full h-3" />
      </div>
    </section>
  );
};
