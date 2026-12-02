import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Heart } from 'lucide-react';
import { birthdayConfig, SpecialTrait } from '../config/birthdayConfig';
import { useAuthProgress } from '../context/AuthProgressContext';
import { SafeImage } from './SafeImage';

function TraitIllustration({ variant }: { variant: SpecialTrait['illustrationVariant'] }) {
  if (variant === 'pout') {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24 mx-auto" aria-hidden="true">
        <circle cx="60" cy="52" r="34" fill="#F7DCE8" />
        <path d="M35 46C35 28 85 28 85 46C85 36 74 24 60 24C46 24 35 36 35 46Z" fill="#49354F" />
        <circle cx="49" cy="52" r="3" fill="#49354F" />
        <circle cx="71" cy="52" r="3" fill="#49354F" />
        <circle cx="43" cy="58" r="4" fill="#D6A0B5" opacity="0.6" />
        <circle cx="77" cy="58" r="4" fill="#D6A0B5" opacity="0.6" />
        <path d="M55 64Q60 61 65 64" stroke="#49354F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M26 30L32 24M92 30L86 24" stroke="#D6A0B5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 'smile') {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24 mx-auto" aria-hidden="true">
        <circle cx="60" cy="52" r="34" fill="#E8DDF8" />
        <path d="M34 46C34 26 86 26 86 46C86 35 73 22 60 22C47 22 34 35 34 46Z" fill="#49354F" />
        <path d="M45 50Q49 46 53 50" stroke="#49354F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M67 50Q71 46 75 50" stroke="#49354F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M53 60Q60 68 67 60" stroke="#49354F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M24 36C24 32 29 30 31 34C33 30 38 32 38 36C38 40 31 44 31 44C31 44 24 40 24 36Z" fill="#D6A0B5" />
        <path d="M84 32C84 29 88 27 90 30C92 27 96 29 96 32C96 35 90 38 90 38C90 38 84 35 84 32Z" fill="#E8CA87" />
      </svg>
    );
  }
  if (variant === 'boba') {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24 mx-auto" aria-hidden="true">
        <circle cx="60" cy="50" r="36" fill="#F7DCE8" />
        <rect x="46" y="34" width="28" height="40" rx="8" fill="#FFFAFC" stroke="#49354F" strokeWidth="2" />
        <rect x="48" y="48" width="24" height="24" rx="5" fill="#E8CA87" opacity="0.7" />
        <line x1="60" y1="20" x2="60" y2="48" stroke="#D6A0B5" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="54" cy="64" r="2.5" fill="#49354F" />
        <circle cx="61" cy="66" r="2.5" fill="#49354F" />
        <circle cx="67" cy="62" r="2.5" fill="#49354F" />
        <path d="M26 36L28 42L34 44L28 46L26 52L24 46L18 44L24 42Z" fill="#E8CA87" />
      </svg>
    );
  }
  if (variant === 'puzzle') {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24 mx-auto" aria-hidden="true">
        <path
          d="M60 80C60 80 26 60 26 37C26 26 35 18 45 18C52 18 57 22 60 27C63 22 68 18 75 18C85 18 94 26 94 37C94 60 60 80 60 80Z"
          fill="#F7DCE8"
          stroke="#49354F"
          strokeWidth="2"
        />
        <path
          d="M60 27V80C60 80 94 60 94 37C94 26 85 18 75 18C68 18 63 22 60 27Z"
          fill="#E8DDF8"
          stroke="#49354F"
          strokeWidth="2"
        />
        <circle cx="60" cy="50" r="6" fill="#FFFAFC" stroke="#49354F" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <div className="w-full h-24 rounded-2xl overflow-hidden border border-[#D6A0B5]/40">
      <SafeImage
        src={birthdayConfig.artwork.brotherSisterSunset}
        alt="Brother and sister sitting together"
        fallbackLabel="Brother & Sister"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function WhySpecialSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { progress, toggleTraitLike } = useAuthProgress();

  const toggleExpand = (id: string) => {
    setExpandedId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="surprise"
      className="relative overflow-hidden bg-gradient-to-b from-[#E8DDF8] via-[#F7DCE8]/85 to-[#E8DDF8] py-16 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#49354F]">
            {birthdayConfig.specialTraits.heading} ♡
          </h2>
          <div className="mt-2 flex items-center justify-center gap-3 text-[#49354F]">
            <span className="h-px w-8 bg-[#D6A0B5]" />
            <p className="font-bengali text-lg sm:text-xl font-semibold">
              {birthdayConfig.specialTraits.subtitle}
            </p>
            <span className="h-px w-8 bg-[#D6A0B5]" />
          </div>
          <p className="mt-3 font-bengali text-sm sm:text-base text-[#49354F]/85 leading-relaxed">
            {birthdayConfig.specialTraits.intro}
          </p>
        </div>

        {/* 5 Interactive Trait Cards */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {birthdayConfig.specialTraits.items.map((trait) => {
            const isOpen = expandedId === trait.id;
            const isLiked = progress.likedTraits.includes(trait.id);

            return (
              <motion.div
                key={trait.id}
                layout
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-3xl bg-[#FFFAFC]/92 border-2 border-[#E8CA87]/55 p-5 shadow-[0_12px_30px_rgba(73,53,79,0.1)] flex flex-col items-center text-center"
              >
                <div className="w-full mb-3">
                  <TraitIllustration variant={trait.illustrationVariant} />
                </div>

                {/* Pink Ribbon Label */}
                <div className="w-full rounded-2xl bg-gradient-to-r from-[#F7DCE8] via-[#FCEBF2] to-[#F7DCE8] border border-[#D6A0B5]/50 px-4 py-2.5 shadow-sm">
                  <h3 className="font-bengali text-base font-bold text-[#49354F] leading-snug">
                    {trait.title}
                  </h3>
                </div>

                <p className="mt-3 font-bengali text-sm text-[#49354F]/85 leading-relaxed">
                  {trait.subtitle}
                </p>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden w-full"
                    >
                      <div className="mt-3 rounded-2xl bg-[#E8DDF8]/50 border border-[#D6A0B5]/40 p-3.5 text-sm font-bengali text-[#49354F] leading-relaxed">
                        {trait.deeperNote}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-4 pt-2 flex items-center justify-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => toggleExpand(trait.id)}
                    className="min-h-[42px] px-5 py-2 rounded-full bg-gradient-to-r from-[#49354F] to-[#63436B] text-[#FFFAFC] text-xs sm:text-sm font-bengali font-medium shadow-md hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{isOpen ? 'বন্ধ করো' : 'আরও জানুন ♡'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => void toggleTraitLike(trait.id)}
                    aria-label={isLiked ? 'Remove heart' : 'Heart this card'}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      isLiked
                        ? 'bg-[#F7DCE8] border-[#D6A0B5] text-rose-500'
                        : 'bg-white border-[#D6A0B5]/40 text-[#49354F]/50 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Quote Plaque */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#49354F] via-[#5E3E69] to-[#49354F] border-2 border-[#E8CA87]/65 p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex-1 space-y-2">
            <p className="font-bengali text-xl sm:text-2xl font-semibold text-[#FFFAFC] leading-relaxed">
              {birthdayConfig.specialTraits.quote}
            </p>
            <p className="font-bengali text-sm sm:text-base text-[#E8CA87]">
              {birthdayConfig.specialTraits.quoteAuthor}
            </p>
          </div>
          <div className="w-full md:w-64 h-36 rounded-2xl overflow-hidden border border-[#E8CA87]/50 shrink-0 shadow-lg">
            <SafeImage
              src={birthdayConfig.artwork.brotherSisterSunset}
              alt="Brother and sister watching the twilight together"
              fallbackLabel="Always Together"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
