import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GalleryImage } from '../types';

interface GalleryModalProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ image, onClose, onPrev, onNext }) => {
  const { language } = useLanguage();

  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl w-full bg-[#0B0235] text-white rounded-xl overflow-hidden border border-[#4B5ECB]/40 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between p-4 bg-[#0B0235]/90 border-b border-white/10">
          <div>
            <span className="text-xs font-mono text-[#4B5ECB] uppercase tracking-widest block">
              {language === 'en' ? image.categoryEn : image.categoryHi}
            </span>
            <h3 className="text-lg font-bold text-white">
              {language === 'en' ? image.titleEn : image.titleHi}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Main Image Container */}
        <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[75vh] overflow-hidden group">
          <img 
            src={image.url} 
            alt={language === 'en' ? image.titleEn : image.titleHi}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
          />

          {onPrev && (
            <button
              onClick={onPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-3 bg-black/60 text-white rounded-full hover:bg-[#4B5ECB] transition-colors"
              aria-label="Previous image"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          )}

          {onNext && (
            <button
              onClick={onNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-black/60 text-white rounded-full hover:bg-[#4B5ECB] transition-colors"
              aria-label="Next image"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#0B0235] border-t border-white/10 flex justify-between items-center text-xs text-white/70">
          <span>Kanodia Sales & Service - Tata Authorised Service Centre</span>
          <span>Pan-India Fleet Care Standards</span>
        </div>
      </div>
    </div>
  );
};
