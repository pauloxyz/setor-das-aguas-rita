import React, { useEffect } from 'react';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && item) {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const nextIndex = (currentIndex + 1) % items.length;
        onSelect(items[nextIndex]);
      }
      if (e.key === 'ArrowLeft' && item) {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onSelect(items[prevIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#182421]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 animate-fadeIn"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 text-[#F3EFE7] hover:text-[#B96A43] bg-black/30 hover:bg-black/50 transition-colors z-20"
        aria-label="Fechar visualização"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 text-[#F3EFE7] hover:text-[#B96A43] bg-black/40 hover:bg-black/60 transition-colors z-20"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 text-[#F3EFE7] hover:text-[#B96A43] bg-black/40 hover:bg-black/60 transition-colors z-20"
        aria-label="Próximo"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
      >
        <img
          src={item.src}
          alt={item.alt}
          className="max-w-full max-h-[75vh] object-contain border border-[#F3EFE7]/15 shadow-2xl"
        />

        {/* Caption */}
        <div className="w-full mt-4 flex items-center justify-between text-[#F3EFE7] px-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-architectural text-[#B96A43] block">
              {item.category}
            </span>
            <p className="font-display text-base font-bold text-[#F3EFE7]">
              {item.title}
            </p>
          </div>
          <span className="text-xs font-mono text-[#F3EFE7]/60">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
};
