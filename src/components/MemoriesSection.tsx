import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Images,
  X,
} from 'lucide-react';
import { birthdayConfig, PhotoMemory } from '../config/birthdayConfig';

function MemoryPhotoCard({
  photo,
  onClick,
}: {
  photo: PhotoMemory;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{ rotate: `${photo.tiltDeg}deg` }}
      className="group relative text-left bg-[#FFFAFC] p-3 pb-4 rounded-xl shadow-[0_12px_30px_rgba(73,53,79,0.16)] border border-[#D6A0B5]/35 transition-shadow hover:shadow-[0_18px_40px_rgba(73,53,79,0.25)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#49354F]"
    >
      {/* Top Washi Tape */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 rounded-sm bg-[#E8CA87]/65 border border-[#E8CA87]/50 shadow-sm rotate-[-2deg]"
      />

      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#F7DCE8] to-[#E8DDF8] flex items-center justify-center">
        {!imgError ? (
          <img
            src={photo.url}
            alt={photo.caption}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="p-4 text-center flex flex-col items-center justify-center gap-2 text-[#49354F]/70">
            <Heart className="w-8 h-8 text-[#D6A0B5]" />
            <span className="text-xs font-medium">{photo.caption}</span>
          </div>
        )}
      </div>

      <p className="mt-3 text-center font-serif-display italic text-lg font-semibold text-[#49354F]">
        {photo.caption}
      </p>
      <p className="mt-0.5 text-center font-bengali text-xs text-[#49354F]/70 truncate">
        {photo.bengaliCaption}
      </p>
    </motion.button>
  );
}

export function MemoriesSection() {
  const photos = birthdayConfig.memories.photos;
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = showAll ? photos : photos.slice(0, 4);

  const closeLightbox = () => setLightboxIndex(null);

  const prevPhoto = () => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + photos.length) % photos.length
    );
  };

  const nextPhoto = () => {
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % photos.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 45) prevPhoto();
    if (dx < -45) nextPhoto();
    touchStartX.current = null;
  };

  return (
    <section
      id="memories"
      className="relative overflow-hidden bg-gradient-to-b from-[#F7DCE8] via-[#FFFAFC] to-[#E8DDF8] py-16 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto relative">
        {/* Pinned Sticky Note on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:flex flex-col items-center absolute -top-2 right-2 rotate-3 bg-[#FFF8FB] border border-[#D6A0B5]/50 rounded-xl px-4 py-3 shadow-md z-10 max-w-[155px] text-center"
        >
          <span className="w-4 h-4 -mt-5 mb-1 rounded-full bg-[#D6A0B5] border-2 border-[#FFFAFC] shadow" />
          <p className="font-serif-display italic text-sm font-semibold text-[#49354F] leading-snug">
            {birthdayConfig.memories.stickyNote} ♡
          </p>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-[#D6A0B5]" />
            <Heart className="w-4 h-4 text-[#49354F]" />
            <span className="h-px w-10 bg-[#D6A0B5]" />
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#49354F] leading-tight">
            {birthdayConfig.memories.heading} ♡
          </h2>
          <div className="mt-3 flex items-center justify-center gap-3 text-[#49354F]/85">
            <span className="hidden sm:inline-block h-px w-10 bg-[#D6A0B5]/70" />
            <p className="font-bengali text-base sm:text-lg font-medium">
              {birthdayConfig.memories.subtitle} ♡
            </p>
            <span className="hidden sm:inline-block h-px w-10 bg-[#D6A0B5]/70" />
          </div>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 px-2 sm:px-0">
          {visiblePhotos.map((photo, idx) => (
            <MemoryPhotoCard
              key={photo.id}
              photo={photo}
              onClick={() => setLightboxIndex(idx)}
            />
          ))}
        </div>

        {/* Toggle More Memories */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="min-h-[46px] inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#5D3C67] via-[#7A4D84] to-[#5D3C67] text-[#FFFAFC] px-7 py-3 text-sm font-medium border border-[#E8CA87]/60 shadow-[0_8px_24px_rgba(73,53,79,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Images className="w-4 h-4 text-[#F7DCE8]" />
            <span>
              {showAll
                ? birthdayConfig.memories.showLessLabel
                : `${birthdayConfig.memories.viewMoreLabel} (${photos.length})`}
            </span>
            <ChevronRight
              className={`w-4 h-4 transition-transform ${showAll ? 'rotate-90' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 bg-[#231428]/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Memory Photo Lightbox"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-[#FFFAFC] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-[#FFFAFC] flex items-center justify-center cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={photos[lightboxIndex].id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-lg w-full bg-[#FFFAFC] rounded-2xl p-3 sm:p-4 shadow-2xl border border-[#E8CA87]/50 text-center"
            >
              <div className="aspect-[4/5] max-h-[65vh] w-full rounded-xl overflow-hidden bg-[#F7DCE8]/40">
                <img
                  src={photos[lightboxIndex].url}
                  alt={photos[lightboxIndex].caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#2A1B30]/5"
                />
              </div>
              <p className="mt-3 font-serif-display italic text-2xl font-semibold text-[#49354F]">
                {photos[lightboxIndex].caption}
              </p>
              <p className="mt-0.5 font-bengali text-sm text-[#49354F]/80">
                {photos[lightboxIndex].bengaliCaption}
              </p>
              <p className="mt-2 text-xs text-[#49354F]/55">
                {lightboxIndex + 1} / {photos.length} · Swipe or tap arrows
              </p>
            </motion.div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-[#FFFAFC] flex items-center justify-center cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
